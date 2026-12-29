Kai games wale ek lambe rewards log se har turn ka discounted return nikaalo.

**`worth_now(rewards, ends, gamma)` likho.** `rewards` whole numbers ki 1-D array hai (negative wale fine hain). `ends` usi length ki 0 aur 1 ki 1-D array hai: 1 game ka aakhri turn batata hai, aur wo turn usi game ka hai.

Turn $i$ ki keemat hai

$$G_i = r_i + \gamma\, r_{i+1} + \gamma^2\, r_{i+2} + \dots$$

jahan $r_i$ turn $i$ ke coins hain, $\gamma$ = `gamma`, aur jod turn $i$ wale game ke aakhri turn par rukta hai. Agle game ke coins kabhi nahi gine jaate. Log kisi game ke beech mein ruk sakta hai; tab sirf likhe hue turns gino.

**Har turn ki keemat wali 1-D float array return karo.** Inputs ko mat badalna.
