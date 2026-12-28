Radio message shor ke beech ek ek letter karke aata hai. Har letter se pehle ek chhota model har mumkin letter ko ek chance deta hai. Hum sirf wo chance rakhte hain jo usne **sach mein aaye** letter ko diya tha: 1 matlab wo pakka tha aur sahi tha, 0.01 matlab wo buri tarah chaunka.

Agar model har baar $k$ letters mein se barabar guess karta, to har chance $1/k$ hota. Isliye $n$ letters ke chances $r_1, \dots, r_n$ ke liye hum poochhte hain ki kaunsa barabar guess utna hi achha hai: wo $k$ jiske liye $1/k$ ke $n$ chances ka product asli chances ke product ke barabar ho.

$$k = \left( \prod_{j=1}^{n} \frac{1}{r_j} \right)^{1/n}$$

Chhota $k$ matlab behtar model. $k$ ka poora number hona zaroori nahi.

**`guess_sizes(chances, lengths)` likho.** `chances` 1-D float array hai jismein saare messages ke letters ek ke baad ek hain, aur `lengths` poore numbers ka 1-D array: pehle `lengths[0]` chances pehle message ke hain, aur aage bhi aise hi. Do cheezein return karo: har message ke $k$ ka array, aur **saare letters ko ek lamba message maan kar** unka $k$. Ek message mein kai hazaar letters ho sakte hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
