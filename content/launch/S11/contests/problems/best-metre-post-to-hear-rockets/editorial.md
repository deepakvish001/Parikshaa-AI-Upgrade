## Problem

**Find the whole-number post on the road from which the most rockets are within distance `R`.**

```text
Input   Output
4 5     2 4
0 3
7 -4
9 5
2 6
```

The blocks are -4..4, 4..10 and 9..9, so no post lies in three of them and 4 is the first post in two.

## Understand The Problem

- A rocket is heard when `(x - c)² + y² ≤ R²`.
- `c` must be a whole number.
- If nothing is heard anywhere, the answer is `0 0`.

> **Note:** Look at it from the rocket's side.

## Coming Up With The Solution

### Example 1: two rockets on the road

Rockets at 0 and 8 on the road with `R = 4`: blocks -4..4 and 4..12 meet only at post 4, where both are heard.

**Why this example?** It shows that block ends are included.

### Brute force

For each candidate post count all rockets. That is about 900 million distance checks for `n = 30000`.

### Optimal

A rocket with `|y| ≤ R` is heard from the posts `x - w` to `x + w`, where `w` is the integer part of `√(R² − y²)`. Now we need the number covered by the most blocks. The count only rises at a left end, so test those. Sort all left ends and all right ends; at the k-th left end, subtract the blocks that ended before it. Keep the first strictly better post.

## Writing The Solution

Read the input, call `bestPost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-metre-post-to-hear-rocket-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: trusting a rounded floating square root, or removing a block that ends exactly at the post.

**A circle cut by a line is just an interval.**
