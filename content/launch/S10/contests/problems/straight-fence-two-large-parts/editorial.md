## Problem

**Count the diagonals of a convex polygon that leave at least area `K / 2` on both sides.**

```text
Input   Output
4 10    2
0 0
4 0
4 4
0 4
```

In the square only the two diagonals split the area, and each half has twice the area 16. The four sides leave nothing on one side.

## Understand The Problem

- Twice the area of a polygon with whole coordinates is a whole number.
- The two parts add up to the whole reserve.
- A side of the polygon never counts, because `K` is at least 1.

> **Note:** Keep everything in 64-bit whole numbers; decimals are not needed.

## Coming Up With The Solution

### Example 1: a four-cornered plot

Take posts (0,0), (6,0), (6,2), (0,4) and `K = 12`. Twice the whole area is 36. The fence from post 0 to post 2 gives parts of 12 and 24, so it counts. The fence from post 1 to post 3 also gives 12 and 24. The answer is 2.

**Why this example?** Both fences sit exactly on the limit, so a strict comparison would lose them.

### Brute force

For every pair of posts compute both areas from their corners. That is about `n^3` work.

### Optimal

Let `prefix[t]` be the sum of cross products of the first `t` sides, going round twice. Twice the area of the part from `i` to `j` is `prefix[j] - prefix[i] + cross(p[j], p[i])`. It grows as `j` moves on, because the polygon is convex. So the good `j` are those with area from `K` to `total - K`: one block. When `i` moves on, the same part gets smaller, so both ends of the block only move forward. Every fence is found from both its ends, so halve the sum.

## Writing The Solution

Read the input, call `countFences`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:straight-fence-two-large-parts-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: strict comparisons, halving areas early, or forgetting that the other part must be large too.

**On a convex polygon a part only grows with its end, so two pointers can walk around it.**
