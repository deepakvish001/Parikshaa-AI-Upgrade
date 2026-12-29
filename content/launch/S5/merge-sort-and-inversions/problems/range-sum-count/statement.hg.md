Tumhe `n` dino ke profits `a[1], a[2], ..., a[n]` diye hain, jo negative bhi ho sakte hain. **Stretch** din `l` se `r` tak lagaatar hai (`1 ≤ l ≤ r ≤ n`), total `a[l] + a[l + 1] + ... + a[r]`. Total kam se kam `L` aur zyada se zyada `R` ho to wo **steady** hai. **Steady stretches gino** (koi na ho to `0`).

`n(n + 1) / 2` stretches hain, `n = 2 · 10^5` par lagbhag `2 · 10^10`, ek ek try karne ke liye bahut zyada. Prefix sums aur merge sort use karo:

- Maano `p[0] = 0` aur `p[r] = a[1] + ... + a[r]`. Stretch `l..r` ka total `p[r] − p[l − 1]` hai. Yaani `p` me aise pairs `i < j` gino jinme `L ≤ p[j] − p[i] ≤ R`.
- `sortCount(p, lo, hi, L, R)` (Python me `sort_count(p, tmp, lo, hi, L, R)`, C me `sort_count`) `p[lo..hi]` ko merge sort se sort kare aur uske andar ke aise pairs lautaaye.
- `countRangeSums(a, L, R)` (Python aur C me: `count_range_sums`) `p` banaye aur `sortCount(p, 0, n, L, R)` lautaaye.

Prefix sums `2 · 10^14` tak ja sakte hain aur jawab `2 · 10^10` paar kar sakta hai: 64-bit numbers use karo (C++ aur C me `long long`, Java me `long`).
