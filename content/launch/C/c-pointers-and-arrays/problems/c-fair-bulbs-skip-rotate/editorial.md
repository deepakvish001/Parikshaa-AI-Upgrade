## Problem

**How do you rotate, in place, the values at every `d`-th position of an array?**

```text
Input           Output
7 1             1 6 3 2 5 4 7
1 2 3 4 5 6 7
2 2 3 1
```

Places 2, 4 and 6 hold 2, 4 and 6. One move to the right gives 6, 2, 4; the other bulbs do not move.

## Understand The Problem

- The command counts only the picked bulbs: one move takes a colour `d` places along the string.
- `k` can be huge or negative, but `m` moves bring everything back.

> **Note:** only the chain of picked bulbs may change.

## Coming Up With The Solution

### Example 1: five picked colours moved two to the right

Take picked colours 1 2 3 4 5 and `k = 2`. Reverse all: 5 4 3 2 1. Reverse the first two: 4 5 3 2 1. Reverse the other three: 4 5 1 2 3. The last two colours are now in front, as two right moves should give.

**Why this example?** three reversals put both blocks in their new order without any extra array.

### Brute force

Shift the chain by one place, `r` times. Each shift touches `m` bulbs, so one command can cost ten thousand million steps at the largest size.

### Optimal

First `r = k % m`. In C the remainder keeps the sign of `k`, so add `m` when it is negative; keep `k` as `long long` until then. A helper reverses a chain given by its first pointer, its length and the step `d`, swapping `first + i*d` with `first + j*d` while `i < j`. Reverse the whole chain, then its first `r`, then the chain of `m - r` that starts at `first + r*d`. Each command costs about `m` swaps.

## Writing The Solution

Read the input, call `spin`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * m) and the extra space is O(1).

Common mistake: storing `k` in an `int`, or trusting `%` to give a non-negative result for a negative `k`.

**Rotation is three reversals, and a step `d` changes only how the pointer moves.**
