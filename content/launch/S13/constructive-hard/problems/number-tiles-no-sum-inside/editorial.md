## Problem

**Choose at least n/(k+1) tiles so that no chosen tile is a sum of k chosen tiles.**

```text
Input            Output
7 2              3
3 9 4 12 5 7 8   3 5 7
```

At least 7 / 3 tiles are needed, so 3. The sums of two chosen tiles are 6, 8, 10, 12, 14, and none of them is chosen.

## Understand The Problem

- The same tile may be used again in a sum, so `x` and `k · x` never go together.
- The numbers can be anything, so sorting or parity alone cannot promise enough tiles.
- A larger set is fine, a smaller one is not.

> **Note:** `P = 2^31 - 1` is a prime above 10^9, so no tile is 0 modulo `P`. The product of two remainders needs 64 bits.

## Coming Up With The Solution

### Example 1: k = 2 with P = 11, tiles 1, 2, 4, 8

The interval is 11/3 to 22/3, so remainders 4 to 7. With `r = 1` only tile 4 stays, but two tiles are needed. With `r = 3` the remainders are 3, 6, 1, 2, so again one. With `r = 5` they are 5, 10, 9, 7, and tiles 1 and 8 stay.

**Why this example?** It shows that one try may fail and that we just try again.

### Brute force

Take or leave each tile. This is exponential in `n`.

### Optimal

Let `I` be the remainders strictly between `P/(k²-1)` and `kP/(k²-1)`. A sum of `k` of them lies between `kP/(k²-1)` and `P + P/(k²-1)`, so modulo `P` it is never in `I`. A true sum stays true modulo `P` after multiplying by `r`. So the tiles with `tile · r mod P` in `I` are safe. For a random `r` each tile lands on every nonzero remainder equally often, and `I` holds at least `1/(k+1)` of them. On average at least `n/(k+1)` tiles stay, so some `r` is good. Try random ones and count.

## Writing The Solution

Read the input, call `safeTiles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:number-tiles-no-sum-inside-run]]

The time complexity is O(n) for each try, a few tries on average and the extra space is O(n).

Common mistake: using the middle third also for `k = 3`. Three remainders near `P/3` add up to about `P`, but three near `P/2` come back to `P/2`.

**If the average is good enough, a good choice exists, and random tries find it.**
