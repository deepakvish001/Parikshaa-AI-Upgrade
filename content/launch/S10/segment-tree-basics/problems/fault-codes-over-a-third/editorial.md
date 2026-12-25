## Problem

**List every code shown by more than one third of the meters in a stretch, while codes change.**

```text
Input         Output
6 5           3 7
7 7 3 9 3 7   3 7
2 1 5         7
1 4 7         7
2 3 6
2 4 4
2 1 6
```

In meters 1 to 5 the codes are 7, 7, 3, 9, 3. A third of 5 is less than 2, so 7 and 3 both qualify, and 9 does not.

## Understand The Problem

- More than a third is a strict test: `3 · times > length`.
- At most two codes can pass it, so a line has at most two numbers.
- A change affects only one meter.

> **Note:** A code cannot be found from the most common code of each half, because it may be second or third in both.

## Coming Up With The Solution

### Example 1: cancelling in threes

Take codes 5, 8, 5, 2, 5, 9. Remove three different codes together, say 5, 8, 2. Left are 5, 5, 9. No more triples exist, so the candidates are 5 and 9. Counting shows 5 three times out of 6, and 9 only once.

**Why this example?** A candidate may be false, like 9 here, so counting afterwards is needed.

### Brute force

Count all codes of the stretch in a map for each question. That is up to 30000 by 30000 steps.

### Optimal

Removing three different codes lowers the length by 3 and any code by at most 1, so a code above a third stays above a third. Keep two codes with counters in each node. To join, add the other node's pairs one at a time, and when a third code appears, lower all three counters. Join the blocks of the query. To count a candidate, sort all pairs (code, position) that ever occur, and keep a tree with 1 on the pairs that are true now. The count is the sum between `(code, l)` and `(code, r)`.

## Writing The Solution

Read the input, call `commonCodes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fault-codes-over-a-third-run]]

The time complexity is O((n + q) · log² n) and the extra space is O(n + q).

Common mistake: trusting the counters of the summary as real counts. They are only what is left after cancelling.

**A few candidates that merge, plus one exact check, beat counting everything.**
