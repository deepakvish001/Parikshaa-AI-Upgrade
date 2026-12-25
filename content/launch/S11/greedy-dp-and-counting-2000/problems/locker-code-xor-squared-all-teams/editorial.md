## Problem

**Add the square of the XOR of every team of `k` holders.**

```text
Input   Output
3 2     14
1 2 3
```

The three teams give 3, 2 and 1, whose squares add to 14.

## Understand The Problem

- XOR sets a bit when an odd number of members have it.
- The square is of the whole master code, not of single bits.
- The sum is printed modulo `1000000007`.

> **Note:** The code is `Σ 2^p·bit_p`, so its square is `Σ 2^(p+q)·bit_p·bit_q`.

## Coming Up With The Solution

### Example 1: two bits

Take codes 1, 2, 3 and `k = 2`, and bits 0 and 1. Two holders have bit 0, two have bit 1, and two have exactly one of them. Choosing 2 of 3 with a group of 2 gives a signed sum of `1 − 2 = −1`. So both bits are 1 in `(3 + 1 + 1 − 1) / 4 = 1` team, the one with code 3.

**Why this example?** It is small enough to check by listing the three teams.

### Brute force

List all teams and XOR them. With 5000 holders that is impossible.

### Optimal

Let `s_p = +1` if an even number of members have bit `p`, else `−1`. Both bits are 1 exactly when `(1 − s_p)(1 − s_q) / 4` is 1. Expanding gives `1`, `s_p`, `s_q` and `s_p·s_q`. Members with both bits change both signs, which cancels, so `s_p·s_q` is the sign of the holders with exactly one of the bits. The sum of signs for a group of `m` holders is `Σ (−1)^j·C(m, j)·C(n−m, k−j)`. There are at most 465 different `m`, each costing `O(n)`.

## Writing The Solution

Read the input, call `totalSquares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:locker-code-xor-squared-all-te-run]]

The time complexity is O(B^2 · n), B = 30 bits and the extra space is O(n).

Common mistake: multiplying the counts of the two bits as if they did not depend on each other.

**Products of parities are again a parity, of the items where the two differ.**
