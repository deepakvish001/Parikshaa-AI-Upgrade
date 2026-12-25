Punjab ki ek honey farmer ek maidan dekh rahi hai jisme chaukor cells ki `n` rows aur `m` columns hain. Har cell ki ek value hai: phool shahad dete hain (positive value), aur kaante aur tataiya nuksaan karte hain (negative value).

Wo **ek** electric fence banayegi. Fence cells ki sides ke saath chalti hai, aur maidan ke bahar wale border par bhi chal sakti hai. Taar ek band loop hai: wo apni shuruaat par wapas aata hai, aur khud ko kabhi cross ya touch nahi karta, cell ke corner par bhi nahi. Taar cell ki jitni sides use karta hai, har ek ka daam `w` hai.

Uska profit loop ke **andar** ke saare cells ki values ka sum hai, minus taar ka daam.

**Sabse bada profit batao.** Wo generator pehle hi khareed chuki hai, isliye use aisa loop banana hi hai jiske andar kam se kam ek cell ho, chahe profit negative ho.

Function `bestLoop(n, m, w, value)` likho (Python aur C me: `best_loop`) jo ye profit lautaye.
