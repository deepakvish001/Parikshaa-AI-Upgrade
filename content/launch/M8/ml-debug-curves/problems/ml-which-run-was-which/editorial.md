## Problem

**Give every log its own setting so that all distances together are least.**

```text
Input         Output
1             1 0
2 1 3         26.50949055
1
2
0.5 0
0.9 0
2 0.2 0.02
2 0.5 0.125
```

Run 0 likes setting 0 a little more, but run 1 needs it: without it run 1 is 51.806 away. So run 0 gives way.

## Understand The Problem

- Each setting is used by exactly one run.
- What counts is the sum over all runs, not how well any single run fits.
- Logarithms are used because losses shrink by factors; otherwise the first few steps would decide everything.

> **Note:** The distances were right all along. Good numbers do not help when the choice made from them is short-sighted.

## Coming Up With The Solution

### Example 1: a table of three runs

Distances: run 0 has 1, 2, 9; run 1 has 1, 5, 9; run 2 has 4, 3, 5. First come, first served gives 1 + 5 + 5 = 11. With run 0 on setting 1 and run 1 on setting 0 the sum is 2 + 1 + 5 = 8.

**Why this example?** Run 0 loses only 1 by giving way, and run 1 gains 4.

### Brute force

Try all orders of the settings. For 12 runs that is 479 million orders in a case.

### Optimal

Go through the runs in order. What the later runs can do depends only on which settings are gone, not on who took them. So store the least remaining sum for every set of gone settings, from the full set back to the empty one: 4096 sets with 12 tries each. Then walk forward and take the smallest setting that keeps the best sum.

## Writing The Solution

Read the input, call `match_runs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(2^k k + k^2 T) and the extra space is O(2^k + k T).

Common mistake: Taking the nearest pair of the whole table first. It no longer depends on the order, but the last pair may still be awful.

**When choices take things from each other, compare whole plans, not single steps.**
