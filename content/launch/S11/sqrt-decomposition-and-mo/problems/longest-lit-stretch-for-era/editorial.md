## Problem

**For each range of years, find the longest block of neighbouring trays whose coins lie in that range.**

```text
Input           Output
7 4             3
5 3 9 4 5 4 1   3
3 5             0
3 5             7
6 8
1 9
```

The years 3 to 5 light trays 1, 2, 4, 5 and 6. Trays 4, 5, 6 make the longest stretch, so the answer is 3.

## Understand The Problem

- The question chooses years, and the answer is measured in trays.
- A tray is lit when `x ≤ year ≤ y`.
- With no lit tray the answer is 0.

> **Note:** The trays of an era are scattered, so no window over the trays can describe them.

## Coming Up With The Solution

### Example 1: joining two stretches

Take years 1 3 2 1 1. For years 1 to 1, trays 1, 4, 5 are lit and the answer is 2. Now allow year 2: tray 3 joins trays 4 and 5, so the answer is 3. Allow year 3: tray 2 joins everything and the answer is 5.

**Why this example?** It shows that adding coins in year order only ever joins stretches.

### Brute force

Walk all trays for every era. That is 40000 times 40000 steps, too slow.

### Optimal

Sort the trays by year. An era is then a range of this list, found with two binary searches. Lighting a tray reads the lengths of the stretches beside it and writes the new length at the two ends of the joined stretch. Taking a lamp out would split a stretch, so never do it: group the ranges by the block of their start, grow the end only, then light the few coins of the start block, note the answer and restore the changed cells. The Python code reaches the same answers with bit sets in big integers.

## Writing The Solution

Read the input, call `longestStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-lit-stretch-for-era-run]]

The time complexity is O(n · √q + q · √q) and the extra space is O(n + V + q).

Common mistake: keeping the best length after the undo, or forgetting the undo.

**When adding is easy and removing is hard, add and then roll back.**
