Nashik ke school fest me lucky draw ke `n` tokens hain, jinke number `1, 2, ..., n` hain. Aakhri round ke liye head girl Gauri ko principal ko theek `k` **alag** tokens dene hain jinke numbers ka jod theek `S` ho. Chunne se pehle wo apne options ek tay kram me dekhna chahti hai.

Har tareeke ko uske `k` token numbers **badhte** kram me likho. Tareekon ko dictionary ke shabdon ki tarah compare karte hain: chhote pehle number wala tareeka pehle aata hai; agar pehle numbers barabar hon, to chhota doosra number tay karta hai; aur aise hi. Udaharan ke liye, `n = 6`, `k = 3` aur `S = 10` ke saath saare tareeke, kram me, ye hain:

1. `1 3 6`
2. `1 4 5`
3. `2 3 5`

Tareeke bahut saare ho sakte hain, isliye Gauri sirf pehle kuch chahti hai.

**Har sawaal ke liye print karo ki tum kitne tareeke print kar rahe ho, `c`, jo `m` hai ya saare tareekon ki ginti agar wo chhoti ho. Phir dictionary kram me pehle `c` tareeke print karo, har line par ek.** Agar koi tareeka hi nahi, to sirf `0` print karo.

Tumhe `t` sawaal milte hain. Function `firstWays(n, k, S, m)` likho, jo pehle tareeke lautata hai (Python aur C me naam `first_ways` hai). `n = 60` aur `k = 30` ke saath tokens ke `10^17` se zyada groups hain, isliye search ko har us branch ko rokna hoga jo `S` tak pahunch hi nahi sakti, sirf un branches ko nahi jo use paar kar jaati hain.
