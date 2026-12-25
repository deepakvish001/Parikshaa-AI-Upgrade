## Problem

**After a stream of readings of pairs, say whether the joint weight of two lumps is already fixed, and if so, what it is.**

```text
Input     Output
4 7       5
+ 1 2 5   -1
? 2 1     6
+ 2 3 7   -1
? 1 3
+ 1 3 6
? 1 3
? 4 1
```

Two readings join lumps 1, 2 and 3 in a line, so lumps 1 and 3 have only a known difference. The third reading closes a loop of length 3, and then every weight in that group is known.

## Understand The Problem

- A `+` event is one equation between two weights.
- A `?` event asks about a sum, not about single weights.
- A sum can be fixed while both weights are still free.

> **Note:** Positivity is not used, so only the equations matter.

## Coming Up With The Solution

### Example 1: one line of three readings

Take readings 1+2 = 10, 2+3 = 9, 3+4 = 8 and call lump 1 x. Then lump 2 is 10 - x, lump 3 is x - 1, and lump 4 is 9 - x. The pair 1 and 4 gives 9 whatever x is. The pair 1 and 3 gives 2x - 1, so it is not fixed.

**Why this example?** It shows that the signs alternate along a chain, and only opposite signs cancel.

### Brute force

Keep all equations and row-reduce them, then check whether the asked sum is a mix of them. It is far too slow for 30000 events.

### Optimal

In each group every weight is sign * x + offset, where x is the root's weight. A union-find with path compression keeps sign and offset to the parent. A reading between two groups makes one root a child of the other. A reading inside a group either has opposite signs, and tells nothing new, or equal signs, and then solves x. When groups merge, a known x moves to the new root. A question is answered if the pair is in one group with opposite signs, or if both roots are known.

## Writing The Solution

Read the input, call `pairWeights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clay-lumps-weighed-two-togethe-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: answering -1 for two different groups that are both solved.

**Keep a formula for each value, not a number: sign times one unknown plus a constant.**
