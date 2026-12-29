Necklaces of red `R` and green `G` beads are built in rounds:

- `N(1) = R`;
- `N(k) = N(k − 1) + G + flip(N(k − 1))`;
- **flip** reads a necklace **from the other end** and turns every `R` into `G` and every `G` into `R`.

So `flip(RGG) = RRG`, and:

```text
N(1) = R
N(2) = R G G
N(3) = R G G G R R G
N(4) = R G G G R R G G R G G R R R G
```

`N(k)` has `2^k − 1` beads. You get `t` questions. **For each pair `k p`, print how many `R` beads are among the first `p` beads of `N(k)`** (beads are counted from 1, from the start). For `k = 3`, `p = 5` the beads are `R G G G R`: 2.

`k` can be 60, about `1.15 · 10^18` beads, so you cannot build it. Write a recursive function `redPrefix(k, p)` (in Python and C: `red_prefix`) with **one** recursive call on round `k − 1`.

`p` can pass `2^31`: use a 64-bit number (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript), and make every power of two a 64-bit shift (`1LL << k`, `1L << k`).
