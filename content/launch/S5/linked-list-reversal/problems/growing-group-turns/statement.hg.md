Sardar Patel College ke NCC cadets "growing about-turn" naam ki ek drill practice karte hain. Cadets ek line me khade hote hain. `n` cadets hain, `1` se `n` tak numbered. Cadet `h` sabse aage khada hai, aur har cadet `i` ke liye, `next[i]` wo cadet hai jo cadet `i` ke theek peeche khada hai, ya `0` agar cadet `i` aakhri hai.

Havildar Gill line ko aage se groups me kaatte hain. Pehle group me `1` cadet hai, agle group me `2` cadets, agle me `3`, phir `4`, aur aise hi aage: har group apne pichle group se ek bada hai. Seeti par **har group ulta ghoomta hai**, to group ke andar cadets ulte kram me khade hote hain. Groups khud apni jagah rakhte hain.

Aakhri group me apne number se **kam** cadets ho sakte hain, kyunki line khatam ho jaati hai. Aisa chhota group **sirf tab ghoomta hai jab usme cadets ki ginti even ho**, kyunki cadets jodiyon me ghoomte hain. Odd ginti wala chhota group apna kram rakhta hai.

Jaise, line `4 7 1 3 6 2 5` ke groups `[4]`, `[7 1]`, `[3 6 2]` aur ek chhota aakhri group `[5]` hain, to drill ke baad ye `4 1 7 2 6 3 5` hai. Line `2 5 3 1 4` ke groups `[2]`, `[5 3]` aur even ginti wala ek chhota aakhri group `[1 4]` hain, to ye `2 3 5 4 1` ban jaati hai.

Tumhe kai lines milti hain. **Har ek ke liye drill ke baad aage se cadet numbers print karo.**

Ek function `turnGroups(nxt, n, head)` likho (Python aur C me: `turn_groups`) jo drill **links badal kar** kare aur wo cadet lautaye jo ab sabse aage khada hai. Array `nxt` me ek khaali slot hai, `nxt[n + 1]`, jise tum head ke aage ek **dummy** node ki tarah use kar sakte ho. Tum chaho to pointers ya references ke saath asli nodes bana sakte ho, ya array `nxt` use kar sakte ho jaise input use deta hai, jahan `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Group chhota hai ya nahi, ye use ginne ke baad hi pata chalta hai. Pehle gino, phir tay karo, phir ghumao.
