## Problem

**Count the non-negative solutions of a·x + b·y = c whose total x + y has remainder r by m.**

```text
Input        Output
1            2
3 5 75 3 0
```

Six borders have length 75. Their stone totals go up by 2 each time, and only 15 and 21 are divisible by 3.

## Understand The Problem

- `x` is the number of `a` stones and `y` of `b` stones.
- `m` is the lamp group and `r` the stones left after the last lamp.
- Only the two counts matter, not the order of laying.

> **Note:** `c` can be 10^18, and so can the answer, so use 64-bit types.

## Coming Up With The Solution

### Example 1: stones of 2 and 7 cm

Take c = 40, m = 3 and r = 1. Since 2x + 7y = 40, y must be even: (20,0), (13,2), (6,4). The totals are 20, 15, 10, so each step lowers the total by 5. By 3 the remainders are 2, 0, 1. Only the third pair works, so the answer is 1.

**Why this example?** The totals fall by a fixed step, which is the whole idea.

### Brute force

Try every number of `a` stones and check both rules. That is up to 10^18 tries.

### Optimal

Let `g = gcd(a, b)`; if it does not divide `c`, answer 0. Divide through. Take the smallest `x0` with a modular inverse, and `y0` from it. The solutions are `x0 + k·b`, `y0 - k·a` for `k` from 0 to `K = y0 / a`. The total is `x0 + y0 + k·(b - a)`. So we need `k·(b - a) ≡ r - x0 - y0 (mod m)`. With `h = gcd(b - a, m)` it has solutions only if `h` divides the right side, and then one in every `m / h` values of `k`. Count them up to `K`.

## Writing The Solution

Read the input, call `borderWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garden-border-lamp-count-run]]

The time complexity is O(log) per case and the extra space is O(1).

Common mistake: forgetting that `b - a` may be negative or share a factor with `m`.

**A second rule on the solutions is often just one more congruence on the parameter.**
