Navratri ke mele ke liye Leela ben laal (`R`) aur hare (`G`) moti ke lambe haar banati hain. Har haar ek hi khandani pattern follow karta hai, jo rounds me banta hai:

- round 1 ek akela laal moti hai: `N(1) = R`;
- round `k` round `k − 1` ka haar leta hai, ek hara moti jodta hai, aur phir round `k − 1` ke haar ka **flip** jodta hai: `N(k) = N(k − 1) + G + flip(N(k − 1))`;
- haar ka flip use **doosre sire se** padhna hai, har `R` ko `G` aur har `G` ko `R` bana kar.

To `flip(RGG) = RRG`, aur pehle rounds ye hain:

```text
N(1) = R
N(2) = R G G
N(3) = R G G G R R G
N(4) = R G G G R R G G R G G R R R G
```

`N(k)` me `2^k − 1` moti hain. Grahak aise sawaal poochhte hain: "round `k` ke haar me, pehle `p` motiyon me kitne laal moti hain?". `k = 3` aur `p = 5` ke liye moti `R G G G R` hain: jawab 2 hai.

Tumhe `t` sawaal milte hain. **Har jodi `k p` ke liye print karo ki `N(k)` ke pehle `p` motiyon me kitne `R` moti hain.** Moti 1 se gine jaate hain, haar ki shuruaat se.

`k` 60 ho sakta hai, to ek haar me lagbhag `1.15 · 10^18` moti ho sakte hain: tum use bana nahi sakte. Ek recursive function `redPrefix(k, p)` (Python aur C me: `red_prefix`) likho jo ginti lautaye, round `k − 1` par **ek** recursive call ke saath.

`p` `2^31` paar kar sakta hai: 64-bit number lo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`), aur two ki har power ko 64-bit shift banao (`1LL << k`, `1L << k`).
