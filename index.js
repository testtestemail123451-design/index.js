const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

// BOT TOKEN from Render environment variable
const TOKEN = process.env.TOKEN;

const VC1_ID = "1473363114287173692";       // Entry channel
const FINAL_VC_ID = "1473363188987724021"; // Target channel

client.on("voiceStateUpdate", async (oldState, newState) => {
  if (!newState.channelId) return;

  if (newState.channelId === VC1_ID) {
    try {
      await newState.member.voice.setChannel(FINAL_VC_ID);
      console.log(`Moved ${newState.member.user.tag}`);
    } catch (err) {
      console.error("Move failed:", err);
    }
  }
});

client.login(TOKEN);
