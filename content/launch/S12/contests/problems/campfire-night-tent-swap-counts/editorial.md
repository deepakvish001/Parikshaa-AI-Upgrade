## Problem

**For every m, count placings with exactly m scouts in their own tent or the tent d places on.**

```text
Input   Output
3 1     1 0 3 2
```

With 3 tents and d = 1 each scout has one tent that is not wrong. Using all three of them gives the single placing with m = 0.

## Understand The Problem

- A placing is a permutation: one scout in one tent.
- Tent `i` and tent `(i + d) mod n` are different because `d` is between 1 and `n - 1`.
- The output has `n + 1` numbers, and they add up to `n!` modulo the prime.

> **Note:** The answer for `m = n - 1` need not be zero, because a scout has two wrong tents.

## Coming Up With The Solution

### Example 1: four tents, d = 2

Scouts 0 and 2 share the wrong tents 0 and 2, and scouts 1 and 3 share 1 and 3. So there are two cycles of 4 lines. To have nobody wrong, scouts 0 and 2 take tents 1 and 3 and the others take 0 and 2: 4 ways.

**Why this example?** It shows more than one cycle.

### Brute force

Try all n! placings. It stops near n = 10.

### Optimal

Let `r_k` count the ways to choose k wrong (scout, tent) pairs with all scouts and tents different. The wrong pairs form `g = gcd(n, d)` cycles with `2L = 2n/g` edges. In one cycle the number of ways to choose k separate edges is `2L/(2L-k) * C(2L-k, k)`. Cycles are independent, so take the polynomial to the power `g` with NTT and repeated squaring; the sizes double, so this costs O(n log n). The other scouts fill the other tents in `(n-k)!` ways. A placing with j wrong scouts was counted `C(j, k)` times, so invert: `e_m = sum over k of (-1)^(k-m) C(k, m) r_k (n-k)!`. Written with factorials this is one convolution.

## Writing The Solution

Read the input, call `tentCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:campfire-night-tent-swap-count-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: treating all pairs as one cycle. That holds only when `gcd(n, d) = 1`.

**Forbidden positions are a graph; when it is cycles, count matchings and invert.**
