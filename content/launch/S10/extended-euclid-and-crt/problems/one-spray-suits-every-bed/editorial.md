## Problem

**Find the earliest day from `D` whose remainder is allowed by every bed.**

```text
Input   Output
1       32
3 10
3 1 2
4 0 3
5 2 2
```

Bed 3 forces remainder 2 by 5. Beds 1 and 2 each give two choices, so there are four complete systems. Their first days from 10 are compared and 32 is the smallest.

## Understand The Problem

- `m_i` is the cycle of bed `i`, and `u_i`, `v_i` are the two allowed remainders.
- The day must be at least `D`.
- `-1` means that no choice of remainders is consistent.

> **Note:** One choice per bed turns the problem into an ordinary system of remainders.

## Coming Up With The Solution

### Example 1: two beds with a common factor

Take cycles 6 and 4, allowed {1, 2} and {0, 3}, with `D = 0`. Remainder 1 by 6 is odd, so it needs 3 by 4: day 7. Remainder 2 by 6 is even, so it needs 0 by 4: day 8. The answer is 7.

**Why this example?** Half of the four choices are impossible, and the common factor 2 shows which.

### Brute force

Try `D`, `D+1`, and so on. The full period can be 10^18 days.

### Optimal

Choose a remainder bed by bed, in a recursion. Keep the merged remainder `x` and period `L`. Adding a bed needs `(want − x)` to be divisible by `gcd(L, m)`, and then a modular inverse gives the new `x`. Choices with the same beginning share the work, so there are at most about 2^17 merges in all. At a leaf the first day from `D` is `D + ((x − D) mod L)`.

## Writing The Solution

Read the input, call `sprayDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-spray-suits-every-bed-run]]

The time complexity is O(2^k · log) per case and the extra space is O(k).

Common mistake: keeping only the smallest remainder. It may be below `D` while another choice gives an earlier day after `D`.

**A few binary choices on top of remainders mean: try them all, and share the prefixes.**
