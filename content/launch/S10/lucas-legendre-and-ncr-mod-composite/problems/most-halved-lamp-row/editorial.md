## Problem

**Find the largest power of `p` dividing any number in row `n`, and the first position that reaches it.**

```text
Input   Output
3       2 1
4 2     2 1
9 3     0 0
5 7
```

In base 2, `4` is `100`. There are two places below the top digit and no digit 1 at the bottom, so the depth is 2 and the lamp is `0 + 1 = 1`.

## Understand The Problem

- The exponent of `p` in `C(n, k)` is the number of carries in `k + (n − k)` in base `p`.
- We choose `k`, so we choose where the carries happen.
- `n` is up to `10^18` and there are 20000 tests.

> **Note:** No carry can leave the top place, because the sum is exactly `n`.

## Coming Up With The Solution

### Example 1: a number with a low digit that is stuck

Take `p = 3` and `n = 17 = (1,2,2)`. Both low digits are 2, so no carry can start: the depth is 0. Now take `n = 12 = (1,1,0)`. The lowest digit 0 can carry and so can the next one. The depth is 2 and `k = 12 mod 9 + 1 = 4`. Indeed `C(12, 4) = 495 = 9 · 55`.

**Why this example?** It shows both a blocked row and a row where the best lamp is not a power of `p`.

### Brute force

Build every number of the row and divide by `p` while you can. The row has `10^18` entries, so this cannot work.

### Optimal

A carry leaves place `i` only if `k mod p^(i+1)` is larger than `n mod p^(i+1)`. If all digits of `n` up to place `i` are `p − 1`, this is impossible. Above the first smaller digit, every place below the top one can carry together. So the depth is `L − j`, where `L` is the number of places below the top digit and `j` the length of the run of `p − 1`. The smallest `k` takes one more than the digit at place `j` and copies the digits of `n` above it, up to place `L − 1`. That equals `(n mod p^L) + 1`. If the depth is 0, the answer is lamp 0.

## Writing The Solution

Read the input, call `deepestSplit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:most-halved-lamp-row-run]]

The time complexity is O(log n) per test and the extra space is O(1).

Common mistake: assuming that lamp `p^j` is the deepest. For `n = 12` and `p = 2` lamp 1 gives 12, with depth 2, but lamp 5 gives 792, with depth 3.

**The deepest entry of a row is read from the digits of `n` alone.**
