## Problem

**After each range add, find the longest run of rollers where every step is passable and at most one step is uphill.**

```text
Input       Output
5 4 2       3
5 4 6 3 2   5
3 3 1       4
1 2 2       4
5 5 9
2 4 -1
```

After raising roller 3 by 1 the heights are 5 4 7 3 2. The step 4 to 7 rises by 3, which is above `P = 2`, so it splits the belt.

## Understand The Problem

- A trip depends only on the differences of neighbours, not on the heights themselves.
- Adding `x` to rollers `l..r` leaves all differences inside the block as they were.
- The answer counts rollers, which is one more than the number of steps.

> **Note:** A rise of exactly `P` can still be pushed, and a flat step is free.

## Coming Up With The Solution

### Example 1: a short belt with `P = 1`

Heights 4, 5, 3, 4. The steps are up 1, down 2, up 1: kinds push, free, push. The best run with one push is the first two steps, or the last two. So 3 rollers.

**Why this example?** Two pushes appear with a free step between them, so the runs must overlap but cannot be joined.

### Brute force

Apply the change and scan the belt once per question. It costs `n · q`, 400 million steps.

### Optimal

Keep the differences `d[i] = h[i+1] − h[i]`. A change of `l..r` adds `x` to the difference before `l` and subtracts `x` from the difference after `r`, if they exist. Build a segment tree over the differences. A node stores its length, the longest prefix with no push and with at most one, the same for suffixes, and the best run inside. The best run crossing the middle uses a suffix with one push and a free prefix, or the other way round. A prefix goes into the right child only when it covers the whole left child, and the push allowed there depends on whether the left child already used one. The root gives the answer.

## Writing The Solution

Read the input, call `longestRolls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-roll-with-one-push-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: joining a suffix with one push to a prefix with one push.

**A range add changes only two neighbour differences.**
