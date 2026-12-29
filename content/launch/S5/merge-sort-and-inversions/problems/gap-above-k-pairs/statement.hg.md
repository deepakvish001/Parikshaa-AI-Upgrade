Tumhe `n` heights `a[1], a[2], ..., a[n]` di hain, jo negative bhi ho sakti hain. Posts ka pair `i < j` **drop pair** hai agar

`a[i] − a[j] > k`

**Drop pairs gino** (koi na ho to `0`). Limit `k` negative ho sakti hai: `k = −1` par rule `a[i] − a[j] ≥ 0` hai, yaani barabar heights bhi ginti hain.

`n = 2 · 10^5` par lagbhag `2 · 10^10` pairs hain, ek ek check karne ke liye bahut zyada. Ye shift wala inversion count hai, aur merge sort se hota hai:

- `sortCount(a, lo, hi, k)` (Python me `sort_count(a, tmp, lo, hi, k)`, C me `sort_count`) `a[lo..hi]` ko merge sort se sort kare aur uske andar ke drop pairs lautaaye.
- `countDropPairs(a, k)` (Python aur C me: `count_drop_pairs`) `sortCount(a, 0, n − 1, k)` lautaaye.

`a[j] + k` `3 · 10^9` tak ja sakta hai, jo `2147483647` se zyada hai, aur jawab `2 · 10^10` paar kar sakta hai: 64-bit numbers use karo (C++ aur C me `long long`, Java me `long`).
