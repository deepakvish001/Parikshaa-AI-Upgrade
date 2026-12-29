Ledger me `n` entries `a[i]` hain: sale positive, refund negative, cancel bill `0`. **Group** entries ka koi bhi subset hai, har entry zyada se zyada ek baar. Alag entries chunne wale groups alag hain, numbers same hon tab bhi. Khaali group ka sum `0` hai, isliye `k = 0` par wo ginta hai.

**Theek `k` sum wale groups ki ginti print karo.**

`countTarget(a, k)` likho (Python aur C me: `count_target`). `n` 40 tak hai to `2^40 ≈ 1.1 · 10^12` groups hain, try karne ke liye bahut zyada. Do halves me baanto:

- recursive `collectSums(a, i, end, sum, out)` (Python aur C me: `collect_sums`) `a[i..end-1]` ki har entry pick ya skip kare aur har subset sum store kare, khaali ka bhi;
- har group left hissa plus right hissa hai, isliye har left sum `s` ke liye `k - s` ke barabar right sums gino.

Jawab `2^40` tak aur sums `4 · 10^10` tak ja sakte hain: 64-bit integers use karo (C++ aur C me `long long`, Java me `long`).
