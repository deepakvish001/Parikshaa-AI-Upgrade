## Problem

**Find the largest peg `k ≤ K` where `C(n, k)` is not divisible by `p`, and that value modulo `p`.**

```text
Input   Output
3 5     8 2
13 9    5 2
10 7    24 1
24 24
```

With `p = 5`, `n = 13` is `(2,3)` and `K = 9` is `(1,4)`. The first digit is 1 and the second is `min(3, 4) = 3`, so `k = 8` with mark `C(2,1) · C(3,3) = 2`.

## Understand The Problem

- Write `n`, `K` and `k` in base `p`.
- `C(n, k) mod p` is the product of `C(n_i, k_i)` over the digit places.
- One such factor is zero only when `k_i > n_i`; otherwise it is not divisible by `p`.

> **Note:** There are up to 20000 tests and `n` is up to `10^18`, so we cannot look at the pegs one by one.

## Coming Up With The Solution

### Example 1: a digit that falls early

Take `p = 5`, `n = 38 = (1,2,3)` and `K = 27 = (1,0,2)`. The top digit is 1, still equal to `K`. The next is `min(2, 0) = 0`, still equal. The last is `min(3, 2) = 2`. So `k = 27` and the mark is `C(1,1) · C(2,0) · C(3,2) = 3`.

**Why this example?** Every digit matches the limit or is cut by `n`, so you see both choices.

### Brute force

Start at `K` and go down until a value is not zero. In row `2^59` every peg between 0 and the end is zero, so this needs about `10^17` steps.

### Optimal

A peg is usable exactly when every digit of `k` is at most the digit of `n`. Choose digits from the top. While the chosen digits equal those of `K`, take `min(n_i, K_i)`. As soon as one chosen digit is smaller than `K_i`, every lower digit is free, so take `n_i`. Zero is always possible, so we never go back. Precompute factorials below `p` to get each digit binomial.

## Writing The Solution

Read the input, call `lastPeg`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:last-allowed-peg-on-dial-run]]

The time complexity is O(p + t · log n · log p) and the extra space is O(p).

Common mistake: taking `min(n_i, K_i)` at every place, even after `k` is already smaller than `K`.

**Modulo a prime, a binomial is decided digit by digit in base `p`.**
