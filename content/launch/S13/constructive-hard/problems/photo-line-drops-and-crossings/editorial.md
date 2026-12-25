## Problem

**Order the ranks 1 to n with exactly d drops and k crossed pairs.**

```text
Input   Output
6 2 7   2 5 3 6 1 4
```

The line `2 5 3 6 1 4` falls after 5 and after 6. Player 5 is crossed with 3 others, player 6 with 2, and players 2 and 3 with player 1: 7 pairs.

## Understand The Problem

- The largest `k` is about 5 billion, so sums need 64 bits.
- Every drop is also a crossed pair, but not the other way round.

> **Note:** Any list with `0 <= e[j] <= j` belongs to exactly one line. That is why we may build the counts and not the line.

## Coming Up With The Solution

### Example 1: n = 4, d = 1, k = 3

Read from the back. Put the rise in the middle: `e[1] < e[2]`, the others do not rise. The smallest counts are `0 0 1 0`, the largest are `0 0 2 2`. With `t = 1` we get `0 0 2 1`, sum 3. So from the front the counts are 1, 2, 0, 0, and the line is `2 4 1 3`.

**Why this example?** It shows the smallest row, the largest row and one between them.

### Brute force

Try all orders and count. With 12 players this is already hopeless.

### Optimal

Let `e[j]` be the number of smaller ranks to the right, read from the back. Its sum is `k`, and a drop is a rise `e[j] < e[j + 1]`. Fix the rises. The smallest row `low` counts the rises just before a place. The largest row `high` is `j` right after a rise and stays constant otherwise. If the rises are spread evenly, `low` has the smallest sum of all rows with `d` rises, and `high` the largest. So `k` outside this range gives -1. For each `t` the row `min(high, low + t)` has the same rises. Take the largest `t` with sum at most `k`. Then raise single counts by 1, larger values first and equal values from the back of the line. No rise is lost or made. At last pick each rank with a Fenwick tree.

## Writing The Solution

Read the input, call `photoLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:photo-line-drops-and-crossings-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: raising equal counts in the wrong order. That creates an extra drop.

**Two valid extremes with the same shape can be joined by a clamp that moves in steps of one.**
