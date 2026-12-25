## Problem

**Cover all seams with as few threads of length S as possible.**

```text
Input   Output
6 10    3
1 4
2 3
2 5
2 8
1 6
```

At point 2 the pieces are 3, 5 and 8. Only 3 and 5 fit together, so 8 goes up, but with the 4 cm seam above it is too long and is closed.

## Understand The Problem

- A thread is a path, so through one point it uses at most two seams.
- Each piece that arrives at a point is paired there, sent up, or closed alone.
- One point gives 0 threads.

> **Note:** Only one piece can continue to the parent.

## Coming Up With The Solution

### Example 1: a point with four pieces

Take pieces 2, 3, 7, 8 with S = 10. The pairs (2, 8) and (3, 7) both fit, so two threads end here and nothing goes up. With S = 9 only (2, 7) fits, and one of 3 or 8 can still go up.

**Why this example?** It shows that sending a piece up must never cost a pair.

### Brute force

Try every way of pairing the seams at every point and measure the paths. The number of ways explodes.

### Optimal

Work from the leaves to the root. At a point, sort the pieces and count the most pairs with two pointers. Closing a pair saves one thread, so never lose one. Among the pieces whose removal keeps the pair count, send up the shortest. If removing a piece keeps the count, removing any longer piece does too, so binary search. Add the parent seam; if the length passes S, close the piece and start a new one.

## Writing The Solution

Read the input, call `minThreads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-quilt-seams-fewest-thre-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: sending up the shortest piece without checking the pairs.

**First get the best count in the subtree, then give the parent the best leftover.**
