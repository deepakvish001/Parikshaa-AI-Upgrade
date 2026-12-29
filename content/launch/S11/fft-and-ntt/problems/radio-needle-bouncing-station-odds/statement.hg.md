Ek sui positions `1, 2, ..., m` par rahti hai aur `s` se shuru hoti hai. Knob `k` baar ghumaya jaata hai. `t` jump lengths ki list hai. Har baar list ki ek entry random chuni jaati hai (sab barabar mumkin), aur phir barabar chance se left ya right. Sui utni positions chalti hai.

Wo dial se bahar nahi ja sakti: kinare par kadam bache hon to **takra kar wapas** aati hai aur bache kadam ulti disha me chalti hai. `m = 5` me position `4` se daayein `3` ka jump pehle `5` tak, phir wapas `3` par jaata hai.

**Har position ke liye `k` baar ghumane ke baad sui ke wahan hone ki probability nikalo**, modulo `998244353`: `a/b` ko `a · b^(−1)` likha jaata hai.

Function `needleOdds(m, s, k, jumps)` likho (Python aur C me: `needle_odds`) jo ye `m` numbers lautaye.
