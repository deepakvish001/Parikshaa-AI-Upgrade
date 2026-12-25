Ek purane radio me sui positions `1, 2, ..., m` par ruk sakti hai. Wo position `s` se shuru hoti hai.

Ek bachcha knob `k` baar ghumata hai. `t` jump lengths ki ek list hai. Har baar bachcha list ki ek entry random chunta hai (sab entries barabar mumkin), aur phir barabar chance se left ya right chunta hai. Sui utni positions chalti hai.

Sui dial se bahar nahi ja sakti. Kinare par pahunch kar bhi kadam bache hon to wo **takra kar wapas** aati hai aur bache kadam ulti disha me chalti hai. Jaise `m = 5` me position `4` se daayein `3` ka jump pehle `5` tak, phir wapas `3` par jaata hai.

**Har position ke liye `k` baar ghumane ke baad sui ke wahan hone ki probability nikalo**, modulo `998244353`: fraction `a/b` ko `a · b^(−1)` likha jaata hai.

Function `needleOdds(m, s, k, jumps)` likho (Python aur C me: `needle_odds`) jo ye `m` numbers lautaye.
