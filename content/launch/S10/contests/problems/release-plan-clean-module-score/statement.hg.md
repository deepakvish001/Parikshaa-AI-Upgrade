Ek office me `n` commits ek tay kram me intezaar kar rahe hain. Commit `i` module `a_i` ko chhoota hai. Team ko ye sab **releases** me bhejne hain: har release kram me agle kuch commits leta hai, kam se kam 1 aur zyada se zyada `k`.

Koi module kisi release me **clean** hai agar us release ka **theek ek** commit use chhoota hai. Jo module ek hi release me do ya zyada baar chhua gaya, wo merge conflict deta hai aur kuch nahi kamaata. Wahi module kisi doosre release me phir clean ho sakta hai.

Har release ka har clean module 1 point kamaata hai. Har release par testing ke `p` points kharch bhi hote hain. Score matlab kamaaye hue total points minus total kharch.

**Sabse bada possible score batao.** Wo negative bhi ho sakta hai.

Function `bestScore(n, k, p, a)` likho (Python aur C me: `best_score`).
