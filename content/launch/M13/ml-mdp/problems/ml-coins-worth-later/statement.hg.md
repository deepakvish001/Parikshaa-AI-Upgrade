Ek Ludo club har turn ke baad coins deta hai, aur fine mein kuch wapas bhi leta hai. Club shaam ke saare turns ek lambe log mein likhta hai, ek game ke baad doosra game.

Abhi jeeta hua coin 1 ke barabar hai. Wahi coin **usi game mein** ek turn baad mile to uski keemat sirf `gamma` hai, do turn baad `gamma` guna `gamma`, aur aise hi aage. To turn $i$ ki keemat hai

$$G_i = r_i + \gamma\, r_{i+1} + \gamma^2\, r_{i+2} + \dots$$

yahan $r_i$ turn $i$ ke coins hain, $\gamma$ matlab `gamma`, aur sum us game ke aakhri turn par rukta hai jismein turn $i$ hai. Agle game ke coins kabhi nahi gine jaate.

**`worth_now(rewards, ends, gamma)` likho.** `rewards` poore numbers ka 1-D array hai aur `ends` utni hi lambai ka 0 aur 1 ka 1-D array: 1 game ka aakhri turn batata hai, aur wo turn apne hi game ka hissa hai. Log kisi game ke beech mein bhi ruk sakta hai; tab sirf likhe hue turns gino. Har turn ki keemat ka 1-D float array return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
