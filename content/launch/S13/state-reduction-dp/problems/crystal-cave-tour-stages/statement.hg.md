Ek seedha cave path `n` metre lamba hai, aur uski deewaron par 12 tak kinds ke crystals dikhte hain, number `0` se `11`. Number `crystal[i]` batata hai ki metre `i` par kaun se kinds dikhte hain: ye wahan dikhne wale saare kinds `c` ke `2^c` ka jod hai. To `crystal[i] = 5` matlab kinds `0` aur `2`, aur `crystal[i] = 0` matlab khaali deewar.

Guide path ko **stages** me kaat-ta hai. Har stage ek ya zyada lagataar metres ka hai, aur har metre theek ek stage me hai. **Stage ka number** un saare kinds `c` ke `2^c` ka jod hai jo stage ke kam se kam ek metre par dikhte hain. Guide ka vaada hai ki tour kabhi feeka nahi hoga: **andar jaate hue kisi stage ka number apne se pehle wale stage ke number se chhota nahi hona chahiye.** Barabar numbers theek hain.

Har stage ke ant me visitors chai peete hain. Agar stage metre `i` par khatam hota hai, to wahan ka stall `sale[i]` kamata hai. Aakhri stage metre `n` par khatam hota hai. **Tea stalls ki sabse badi total kamai nikaalo.** Ek hi stage hamesha allowed hai, to tour hamesha hota hai.

Function `bestTour(n, crystal, sale)` likho (Python aur C me: `best_tour`) jo ye total lautaye.
