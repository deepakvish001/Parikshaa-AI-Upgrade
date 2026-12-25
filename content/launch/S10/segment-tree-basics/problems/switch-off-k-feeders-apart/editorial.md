## Problem

**In a range of feeders, save the most load by switching off exactly k feeders, no two adjacent, while loads change.**

```text
Input       Output
5 5         12
5 1 4 2 7   16
2 1 5 2     -1
2 1 5 3     9
2 2 3 2
1 5 1 0
2 1 5 2
```

For feeders 1 to 5 and k = 2, the best pair is 5 and 7, total 12. For k = 3 only places 1, 3 and 5 work: 5 + 4 + 7 = 16.

## Understand The Problem

- Exactly `k` feeders, not at most `k`.
- Feeders outside `l` to `r` are ignored completely.
- The impossible case prints `-1`, and all loads are positive, so no real answer looks like it.

> **Note:** A greedy pick of the largest load can be wrong: in 9, 10, 9 the two outer feeders give 18.

## Coming Up With The Solution

### Example 1: joining two halves

Take left loads 3, 8 and right loads 6, 2, with k = 2. The left half alone can take only one. The best single picks are 8 and 6, but they touch at the joint. So compare 8 + 2 = 10 and 3 + 6 = 9. The answer is 10.

**Why this example?** Each half must tell what it can do when its end feeder is used and when it is not.

### Brute force

Run a DP over the range for every question. That is 30000 steps for 30000 questions, about 900 million.

### Optimal

In a node store `best[first][last][count]`: first and last say whether the end feeders are off, count goes from 0 to 3. A leaf allows count 0 with nothing off, or count 1 with both flags on. To join, try every state of the left with every state of the right and skip those where the left's last and the right's first are both off. The result takes its first flag from the left, its last from the right. A query joins its blocks from left to right.

## Writing The Solution

Read the input, call `bestRelief`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:switch-off-k-feeders-apart-run]]

The time complexity is O(16 · (n + q · log n)) and the extra space is O(16 n).

Common mistake: keeping only the best value per count without the end flags. Then the joint cannot be checked.

**When a rule links neighbours, put the two end choices into the node.**
