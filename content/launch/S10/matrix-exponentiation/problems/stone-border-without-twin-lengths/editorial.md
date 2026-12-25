## Problem

**Count borders of length `n` made of coloured slabs of length 1, 2 and 3 where neighbours differ in length.**

```text
Input     Output
4 2 1 1   8
```

The orders 1+3, 3+1 and 1+2+1 are the only ones without equal neighbours. Each slab of length 1 has 2 colours, so the total is 2 + 2 + 4 = 8.

## Understand The Problem

- `c1`, `c2` and `c3` count the colours of each slab length.
- The rule looks only at lengths, not at colours.
- A colour count of `0` means that slab cannot be used.

> **Note:** The only thing the next slab needs to know about the past is the length of the last slab.

## Coming Up With The Solution

### Example 1: every slab in one colour

With one colour each and length 5, the orders are 1+3+1, 2+3, 3+2 and 2+1+2. There are 4 borders.

**Why this example?** It shows that the same slab length may return, only not right next to itself.

### Brute force

For every length up to `n`, add up the two other endings at the earlier length. This is `O(n)`, hopeless for `n` near 10^18.

### Optimal

Let `f[L][m]` count borders of length `m` ending in length `L`. It equals the colours of `L` times the sum of the other two endings at length `m - L`. The step looks back at most 3, so nine numbers form the state. Work out lengths 1 to 3 directly, then raise the 9 by 9 matrix to the power `n - 3`.

## Writing The Solution

Read the input, call `countBorders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stone-border-without-twin-leng-run]]

The time complexity is O(9^3 · log n) and the extra space is O(9^2).

Common mistake: forgetting that a single slab of length 3 is itself a border of length 3.

**Several linked sequences become one long state vector.**
