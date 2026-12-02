Chalo 3^45 mod M ke liye loop haath se chalaate hain. 45 = base 2 me 101101, to loop 6 baar chalta hai, bits ko sabse neeche wale se padhte hue: 1, 0, 1, 1, 0, 1.

| loop | b | bit | result | squaring ke baad base |
|---|---|---|---|---|
| start | 45 | | 1 | 3 |
| 1 | 45 | 1 | 1 · 3 = 3 | 9 |
| 2 | 22 | 0 | 3 | 81 |
| 3 | 11 | 1 | 3 · 81 = 243 | 6561 |
| 4 | 5 | 1 | 243 · 6561 = 1594323 | 43046721 |
| 5 | 2 | 0 | 1594323 | 175880701 |
| 6 | 1 | 1 | 1594323 · 175880701 mod M = 644897553 | 767713261 |

Table me 3 cheezein dekho:

- **result ab tak padhe bits jodta hai.** Wo 3^1, 3^1, 3^5, 3^13, 3^13 aur aakhir me 3^45 hai: 1, phir 1 + 4, phir 1 + 4 + 8, phir 1 + 4 + 8 + 32. 1594323 3^13 hai, aur 175880701 3^32 mod M hai.
- **Invariant har row par sahi hai.** Loop 4 ki shuruaat me result = 243 = 3^5, base = 6561 = 3^8 aur b = 5, aur 3^5 · (3^8)^5 = 3^45. Doosri row ko bhi aise hi check karo.
- **Mod pehli baar loop 5 par maayne rakhta hai.** 3^16 = 43046721 tak har value M se neeche hai. Phir 43046721^2 lagbhag 1.85 · 10^15 hai, aur `% MOD` use 175880701 tak le aata hai. Mod ke bina agli squaring lagbhag 3.4 · 10^30 hoti aur overflow karti. Aakhri squaring (767713261 = 3^64 mod M) kabhi use nahi hoti. Wo bekaar hai, par nuksaan nahi karti.

Dry-run program har loop ki 1 line print karta hai, result aur base pehle aur baad me. Player me cells b ke bits hain, sabse neeche wale se; chamakti cell us step me padha gaya bit hai. Play dabaane se pehle table ke aakhri 2 columns dhako aur bolo ki har step par result kya banta hai.
