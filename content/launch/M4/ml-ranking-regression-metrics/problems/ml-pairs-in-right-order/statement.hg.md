Ludhiana ki ek dukaan app par purani cycles bechti hai. Ek mechanic ne har dikhayi gayi cycle ko **grade** diya (zyada matlab behtar), aur ek model ne use whole number **score** diya. Team model ko ek seedhe sawaal se baar baar test karti hai: *ek hi search ki in do cycles mein se kaunsi behtar hai?*

Do alag rows lo jinka **search number same** ho aur **grades alag** hon. Ye ek **pair** hai, aur pair ke andar ka order maayne nahi rakhta. Pair

- **right** hai agar zyada grade wali cycle ka score zyada hai;
- **tied** hai agar dono scores barabar hain;
- warna **wrong** hai.

Alag searches ki rows, ya barabar grades wali rows, kabhi pair nahi banati. Tied pair ki value aadhi hai:

$$\text{share} = \frac{\text{right} + \frac{1}{2} \cdot \text{tied}}{\text{pairs}}$$

**`pair_order(search, grades, scores)` likho.** Teeno `n` lambai ke 1-D integer arrays hain, har row ki ek value. Ek search ki rows arrays mein **kahin bhi** ho sakti hain, doosri searches ke saath mili hui. Chaar values return karo: right pairs ki ginti, tied pairs ki ginti, saare pairs ki ginti, aur share. Koi pair na ho to share `-1.0` hai. Inputs ko mat badalna.

`n` 70000 tak ho to do billion se zyada pairs ho sakte hain, isliye har pair ko dekhna bahut dheema hai. Function ke aas paas ka program cases padhta hai aur result print karta hai.
