## Problem

**Raise `a` and `b` so that their XOR is `k`, adding as few ladoos as possible.**

```text
Input   Output
1       1
5 6 2
```

In sample 1 the counts 5 and 7 have XOR 2, so one added ladoo is enough, and zero is not.

## Understand The Problem

- Counts can only grow.
- A large added amount may be needed to clear a bit.
- The final counts can be above `10^18`.

> **Note:** An answer always exists, since both counts can share a very high bit.

## Coming Up With The Solution

### Example 1: one query by hand

Take `a = 4`, `b = 4`, `k = 7`. No pair from 4 to 7 works, since their XOR is below 4. Both counts share the bit 8: the pair 8 and 15 works, with 15 added.

**Why this example?** It shows that both thalis may have to grow.

### Brute force

Try totals 0, 1, 2 and every split. The answer can be near `10^18`.

### Optimal

Where `k` has a 1, exactly one of the final counts `x` and `y` has that bit. Where `k` has a 0, both have it or neither. So `x + y = k + 2c`, where `c` collects the bits set in both, and we want the smallest `c` with `x ≥ a` and `y ≥ b`. Go from bit 60 down. A state says whether `x` is already above `a` and whether `y` is already above `b`. While a count is not yet above, its bit may not be smaller than the old bit. Between two ways to the same state, the smaller prefix of `c` is always better, so keep only that one. The answer is `k + 2c - a - b`.

## Writing The Solution

Read the input, call `fewestLadoos`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-prasad-thalis-lucky-mix-run]]

The time complexity is O(q · 61) and the extra space is O(1).

Common mistake: raising only one thali.

**With `x ^ y` fixed, the sum depends only on the shared bits.**
