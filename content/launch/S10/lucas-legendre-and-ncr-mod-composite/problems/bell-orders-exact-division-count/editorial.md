## Problem

**Find the exponent of the prime `p` in the product of all factorials from `a!` to `b!`.**

```text
Input    Output
3        4
6 9 5    3
8 10 7   7
5 8 3
```

In the first test `6!`, `7!`, `8!` and `9!` have one factor 5 each, so the total is 4.

## Understand The Problem

- Exponents add up when numbers are multiplied, so we need the sum of the exponents of `d!` for `d` from `a` to `b`.
- The exponent of `p` in `d!` is `d // p + d // p² + …`.
- The answer can be near `10^17`, so use 64-bit numbers.

> **Note:** There can be 20000 tests and each range can hold `10^9` days, so we cannot visit the days.

## Coming Up With The Solution

### Example 1: the factorials up to 9 and the prime 3

Take `n = 9` and `q = 3`. The values `i // 3` for `i` from 0 to 9 are 0, 0, 0, 1, 1, 1, 2, 2, 2, 3. There are 3 full blocks and a last block with one number. The sum is `3·3 + 3·1 = 12`. For `q = 9` only `i = 9` gives 1. So the exponent in `1! · … · 9!` is 13.

**Why this example?** It has two powers of the prime, and the last block is shorter than the others.

### Brute force

Visit every day, and for each day add the quotients by all powers of `p`. For `b = 10^9` and `p = 2` this is about `3·10^10` steps for a single test.

### Optimal

Let `S(n)` be the sum of the exponents of `1!` to `n!`. Then the answer is `S(b) − S(a−1)`. Swap the order: for each power `q` of `p`, add `i // q` over all `i` from 0 to `n`. With `full = n // q` and `rest = n % q`, the full blocks give `q · (0 + 1 + … + (full−1))`, and the last block gives `full · (rest + 1)`. There are only about 30 powers, so each test is very fast.

## Writing The Solution

Read the input, call `splitCount`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bell-orders-exact-division-cou-run]]

The time complexity is O(log b) per test and the extra space is O(1).

Common mistake: taking only `q = p`. Then the extra factors of `p²` and higher powers are lost.

**When a sum of factorial exponents is too long, swap the sums and count per power.**
