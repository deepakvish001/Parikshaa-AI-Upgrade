## Problem

**For each remainder, count the `k` with `C(n, k) mod p` equal to it.**

```text
Input   Output
4 3     1 4 0
```

In base 3, `4` is `(1,1)`. Each digit of `k` is 0 or 1 and every factor is 1, giving four turns at spoke 1. The fifth turn is at spoke 0.

## Understand The Problem

- `C(n, k) mod p` is the product of `C(n_i, k_i)` over the digits in base `p`.
- If some `k_i` is larger than `n_i`, the value is 0.
- Otherwise every factor is non-zero, and so is the product.

> **Note:** `n` is up to `10^18`, so the row cannot be listed, but `p` is at most 500.

## Coming Up With The Solution

### Example 1: two digits in base 5

Take `p = 5` and `n = 7 = (1,2)`. The digit 2 offers factors 1, 2, 1, so there are two ways to 1 and one way to 2. The digit 1 offers 1, 1. Together: four ways to 1 and two to 2. That is 6 turns out of 8, so spoke 0 gets 2.

**Why this example?** One digit has a factor other than 1, so the products move between spokes.

### Brute force

Build row `n` modulo `p` and count. That needs about `n²` work, hopeless for `10^18`.

### Optimal

Keep `ways[x]`, the number of choices of the digits seen so far whose product is `x` modulo `p`, for `x` from 1 to `p − 1`. Start with one way at 1. For a digit `d` of `n`, combine every `x` with every `C(d, j)` for `j` from 0 to `d`. Since `d < p`, these binomials are not zero modulo `p`, and a Pascal table below `p` gives them. A digit costs at most `p²` steps. At the end spoke 0 gets `n + 1` minus the sum of the others.

## Writing The Solution

Read the input, call `stopCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bell-wheel-stop-counts-run]]

The time complexity is O(p² · log n / log p) and the extra space is O(p²).

Common mistake: counting spoke 0 inside the digit steps and losing the choices where one `k_i` is larger than `n_i`. Subtracting at the end avoids this.

**Modulo a prime, a whole row of Pascal is a product of small rows, one for each digit.**
