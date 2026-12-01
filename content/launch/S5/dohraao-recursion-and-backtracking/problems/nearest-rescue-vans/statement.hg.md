Mumbai–Pune expressway par ek doodh ka tanker kharab ho gaya hai. Lonavala ka highway control room expressway ko ek lambi seedhi line ki tarah dekhta hai. Uske har point ki ek position metres me hai: control room ke east me positive, west me negative. Tanker position `x` par khada hai.

Expressway par `n` rescue vans hain, `1` se `n` tak numbered. Van `i` position `p_i` par khadi hai. Tanker tak uski **doori** `|p_i - x|` metres hai. Do vans ek hi jagah khadi ho sakti hain.

Control room ko `k` vans chahiye. Wo unhe **sabse paas wali pehle** bulata hai:

- kam doori wali van zyada doori wali van se pehle bulai jaati hai;
- agar do vans ki **doori barabar** ho, to **chhote number** wali van pehle bulai jaati hai.

To calls ka ek tay kram hai, aur theek `k` vans bulai jaati hain.

**`k`-vi bulai gayi van ka number print karo, aur wo kul doori jo `k` bulai gayi vans tanker tak pahunchne me chalti hain.**

Ek function `callVans(p, x, k)` likho (Python aur C me: `call_vans`) jo dono numbers lautaaye.

`10^5` tak vans ho sakti hain. Ek doori `2 · 10^9` ho sakti hai, jo `2^31 − 1` se thoda hi kam hai, aur kul doori `2 · 10^14` tak ja sakti hai: 64-bit integers lo (C++ aur C me `long long`, Java me `long`).
