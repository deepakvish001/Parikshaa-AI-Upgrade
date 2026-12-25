## Problem

**Keep a row of brackets under mirroring, moving and flipping, and report the fewest changes that pair a passage.**

```text
Input     Output
6 8       2
(()))(    1
4 1 6     0
1 4 6     2
4 1 6     -1
3 6 6
4 1 6
2 1 1 5
4 1 6
4 2 4
```

The third answer is 0 only after both a mirrored strip and a redrawn mark.

## Understand The Problem

- Kind `1` reverses and flips; kind `3` only flips.
- Kind `4` asks about the passage on its own and changes nothing.
- An odd length gives `-1`.

> **Note:** After matching all we can, a passage looks like `)))((`.

## Coming Up With The Solution

### Example 1: counting the changes

Take `)))(((((` . Three `)` and five `(` are unpaired. Among the three, change 2, which pairs them with each other and leaves one. Among the five, change 2 and leave one. The two left are `)` and `(`, which need one more change each: ceil(3/2) + ceil(5/2) = 5.

**Why this example?** Both counts are odd, the case where halving their sum would give 4, which is too few.

### Brute force

Rebuild the list and scan the passage for each event, about 10^9 steps.

### Optimal

With `(` as +1 and `)` as -1, let c be minus the smallest prefix sum and o be the total plus c. The answer is ceil(c/2) + ceil(o/2). A treap keeps for each subtree its sum and the smallest and largest prefix and suffix sums. Reversal swaps prefix values with suffix values. Flipping negates everything and exchanges smallest with largest. The two lazy flags are independent, so a mirrored strip sets both.

## Writing The Solution

Read the input, call `pairingRepairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:turned-strip-quotation-marks-r-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: keeping only the minimum prefix, which cannot survive a flip or a reversal.

**Store whatever the operations can turn your answer into.**
