For the Navratri fair, Leela ben makes long bead necklaces with red (`R`) and green (`G`) beads. Every necklace follows one family pattern, built in rounds:

- round 1 is a single red bead: `N(1) = R`;
- round `k` takes the necklace of round `k − 1`, adds one green bead, and then adds the **flip** of the round `k − 1` necklace: `N(k) = N(k − 1) + G + flip(N(k − 1))`;
- the flip of a necklace is read **from the other end**, with every `R` turned into `G` and every `G` into `R`.

So `flip(RGG) = RRG`, and the first rounds are:

```text
N(1) = R
N(2) = R G G
N(3) = R G G G R R G
N(4) = R G G G R R G G R G G R R R G
```

`N(k)` has `2^k − 1` beads. Customers ask questions like "in the round `k` necklace, how many red beads are among the first `p` beads?". For `k = 3` and `p = 5` the beads are `R G G G R`: the answer is 2.

You get `t` questions. **For each pair `k p`, print how many `R` beads are among the first `p` beads of `N(k)`.** The beads are counted from 1, from the start of the necklace.

`k` can be 60, so a necklace can have about `1.15 · 10^18` beads: you cannot build it. Write a recursive function `redPrefix(k, p)` (in Python and C: `red_prefix`) that returns the count, with **one** recursive call on round `k − 1`.

`p` can pass `2^31`: use a 64-bit number (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript), and make every power of two a 64-bit shift (`1LL << k`, `1L << k`).
