## Problem

**For every pass size, find the best value and how many passes reach it, when one train zone may lie outside.**

```text
Input   Output
2 3     5 1
3 10    15 2
1 4     15 1
0 1
```

The empty pass already covers the trains with at most one zone. A pass with one zone covers all three trains.

## Understand The Problem

- `zones[i]` is a bit mask of the zones of train `i`.
- A train is covered when at most one of its zones is missing from the pass.
- Each size from 0 to m gets its own line.

> **Note:** Sum over subsets adds, for every mask, the values of all masks inside it, one bit at a time.

## Coming Up With The Solution

### Example 1: two zones and one train

Take one train on zones 0 and 1 with fare 7. The pass with zone 0 misses only zone 1, so it covers it, and so does the pass with zone 1. The empty pass misses two zones, so its value is 0.

**Why this example?** It shows that one missing zone is allowed and two are not.

### Brute force

For every pass check every train. That is 262144 times 50000 checks, far too slow.

### Optimal

Keep two tables, `none` and `one`. Process the bits one by one. A mask with the bit adds the other half into both tables. A mask without the bit also adds to `one` the `none` of the half that has the bit, because that bit is now outside. Then group the masks by size.

## Writing The Solution

Read the input, call `bestPasses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-railway-pass-one-extra-z-run]]

The time complexity is O(n + m · 2^m) and the extra space is O(2^m).

Common mistake: adding the subset sums of all passes with one more zone, which counts the inside trains many times.

**A second layer in sum over subsets allows one element to stick out.**
