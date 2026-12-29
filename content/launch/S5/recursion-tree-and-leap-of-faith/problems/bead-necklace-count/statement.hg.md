Laal `R` aur hare `G` motiyon ke haar rounds me bante hain:

- `N(1) = R`;
- `N(k) = N(k − 1) + G + flip(N(k − 1))`;
- **flip** haar ko **doosre sire se** padhta hai aur har `R` ko `G`, har `G` ko `R` bana deta hai.

Yaani `flip(RGG) = RRG`, aur:

```text
N(1) = R
N(2) = R G G
N(3) = R G G G R R G
N(4) = R G G G R R G G R G G R R R G
```

`N(k)` me `2^k − 1` moti hain. Tumhe `t` sawaal milte hain. **Har pair `k p` ke liye print karo ki `N(k)` ke pehle `p` motiyon (1 se gin kar) me kitne `R` hain.** `k = 3`, `p = 5` par moti `R G G G R` hain: 2.

`k` 60 ho sakta hai, lagbhag `1.15 · 10^18` moti, isliye haar bana nahi sakte. Recursive function `redPrefix(k, p)` likho (Python aur C me: `red_prefix`) jisme round `k − 1` par **ek** hi recursive call ho.

`p` `2^31` paar kar sakta hai: 64-bit number use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`), aur har power of two 64-bit shift se banao (`1LL << k`, `1L << k`).
