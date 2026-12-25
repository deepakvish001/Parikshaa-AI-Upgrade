## Problem

**Count the pairs of families whose puja days ever meet.**

```text
Input   Output
3       1
4 1
6 1
6 2
```

Days of family 1 are 1, 5, 9, 13 and those of family 2 are 1, 7, 13. Family 3 has 2, 8, 14, all even, so it meets neither.

## Understand The Problem

- Each line is one family: its period `p` and first day `s`.
- A pair counts once, however many days they share.
- Two families with the same numbers are still two families.

> **Note:** `n` is large but `p` is at most 500. The answer can be near 5·10^9.

## Coming Up With The Solution

### Example 1: periods 6 and 10

Take starts 1 and 3 with periods 6 and 10. The gcd is 2 and both starts are odd, so they meet: day 13 is in both lists. With start 4 for the second family, one is odd and one even on every visit, so they never meet.

**Why this example?** Neither period divides the other, yet the answer depends only on parity.

### Brute force

Test every pair with `(s_i - s_j) % gcd(p_i, p_j) == 0`. That is 5·10^9 tests.

### Optimal

The test only needs the period and the start modulo a divisor. Count families by `(p, s)`. For each used period `p` and each divisor `g` of `p`, add the counts into `g` buckets by `s mod g`. Pairs with the same period clash only with the same start, so add `c·(c-1)/2`. For two different periods, take `g = gcd` and add the products of matching buckets. There are at most 125000 pairs of periods.

## Writing The Solution

Read the input, call `clashingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:families-sharing-a-puja-day-run]]

The time complexity is O(P² · log P + n) and the extra space is O(P²).

Common mistake: thinking that two families meet only when one period divides the other.

**Two congruences have a common solution exactly when they agree modulo the gcd.**
