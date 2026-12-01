School ki canteen class 11 ke students chalate hain. Lagaataar `n` dinon tak Meera har din canteen ka munafa rupayon me likhti hai: `a[1], a[2], ..., a[n]`. Jis din nuksaan hua, us din negative number likha jaata hai.

Ek **stretch** lagaataar ek ya zyada din hain, din `l` se din `r` tak (`1 ≤ l ≤ r ≤ n`). Uska total `a[l] + a[l + 1] + ... + a[r]` hai. Principal ek stretch ko **steady** kehte hain agar uska total kam se kam `L` aur zyada se zyada `R` ho (dono sire shaamil).

**Steady stretches gino.** Agar koi stretch steady nahi hai, to `0` print karo.

Kul `n(n + 1) / 2` stretches hain, `n = 2 · 10^5` par lagbhag `2 · 10^10`, isliye unhe ek-ek karke nahi aazma sakte. Prefix sums aur merge sort use karo:

- Maan lo `p[0] = 0` aur `p[r] = a[1] + ... + a[r]`. Stretch `l..r` ka total `p[r] − p[l − 1]` hai. To jawab `p` me un positions ke pairs `i < j` ki ginti hai jinke liye `L ≤ p[j] − p[i] ≤ R`.
- `sortCount(p, lo, hi, L, R)` likho (Python me `sort_count(p, tmp, lo, hi, L, R)`, C me `sort_count`). Ye `p[lo..hi]` ko merge sort se sort karta hai aur `p[lo..hi]` ke andar aise pairs ki ginti lautata hai.
- `countRangeSums(a, L, R)` likho (Python aur C me: `count_range_sums`). Ye `p` banata hai aur `sortCount(p, 0, n, L, R)` lautata hai.

Prefix sums `2 · 10^14` tak ja sakte hain aur jawab `2 · 10^10` paar kar sakta hai: 64-bit numbers lo (C++ aur C me `long long`, Java me `long`).
