`n` pages ke array me amounts `a[i]` hain; ye edition `0` hai. Koi edition kabhi badla nahi jaata, sirf naye bante hain. `q` orders process karo:

- `1 v x w`: edition `v` ki copy banao, page `x` par amount `w` likho, aur naye edition ke roop me save karo.
- `2 v u l r`: edition `v` ki copy banao, phir pages `l` se `r` ko **edition `u`** ke pages `l` se `r` se badal do, aur naye edition ke roop me save karo.
- `3 v l r`: edition `v` me pages `l` se `r` ka total batao. Naya edition nahi banta.

Naye editions ko banne ke kram me number `1, 2, 3, ...` milte hain. `v` aur `u` hamesha pehle se maujood editions hote hain. **Har kind 3 order ka jawab do.**

Function `ledgerSums(n, a, q, t, v, x, y, z)` likho (Python aur C me: `ledger_sums`) jo totals kram se lautaye. Order `i` ke liye `t[i]` kind hai, `v[i]` yaani `v`, aur `x[i]`, `y[i]`, `z[i]` line ke baaki numbers usi kram me hain (jab line me sirf do hon to `z[i]` `0` hai).
