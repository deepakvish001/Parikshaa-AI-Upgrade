Parcel company ke phone laakhon shop numbers scan karte hain. Har shop ka alag counter bahut memory lega, isliye phone `r` rows aur `w` columns ka ek chhota board rakhta hai, shuru mein sab 0. Row `j` mein shop `x` hamesha ye column use karti hai

$$h_j(x) = \big((a_j \cdot x + b_j) \bmod p\big) \bmod w$$

Alag shops ek hi cell share kar sakti hain. Shop ki **reading** uske `r` cells mein sabse chhoti value hai.

Scans ek ke baad ek aate hain. Scan `i` batata hai ki shop `ids[i]` ne `amounts[i]` parcels diye. Har scan par, scan se **pehle** shop ki reading $m$ lo, aur $v = m + \text{amount}$ rakho. Phir shop ke `r` cells mein se jo $v$ se **kam** hain unhe $v$ tak badha do. Jo cells pehle se $v$ ya zyada hain, wo waise hi rehte hain.

Saare scans ke baad ye nikalo:

- `asked` ki har shop ki reading (ho sakta hai wo shop kabhi aayi hi na ho);
- waada ki hui limit $\frac{e}{w} \cdot N$, jahan $e = 2.71828...$ natural log ka base hai aur $N$ saare amounts ka jod;
- **sabse bura excess**: scans mein aayi **saari** alag shops mein, reading minus asli total ki sabse badi value.

**`board_counts(ids, amounts, asked, a, b, p, w)` likho.** `ids`, `amounts` aur `asked` 1-D integer arrays hain, `a` aur `b` ki length `r` hai. `asked` ki readings diye gaye kram mein, limit, aur sabse bura excess return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
