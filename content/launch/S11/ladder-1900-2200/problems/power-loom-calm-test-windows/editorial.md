## Problem

**For each part `l..r` and limit `x`, count the blocks of neighbouring looms with all vibrations at most `x`.**

```text
Input       Output
5 2         6
2 1 4 1 1   2
1 5 2
2 4 1
```

In the first question looms 1, 2, 4 and 5 are calm. They form two blocks of length 2, and each block holds 3 windows, so the answer is 6.

## Understand The Problem

- A loom is calm for a question when `v[i] ≤ x`.
- A maximal calm block of length `m` inside the part gives `m(m+1)/2` windows.
- The answer can be near 5 billion, so it needs 64 bits.

> **Note:** A block that sticks out of `l..r` counts only with its looms inside the part.

## Coming Up With The Solution

### Example 1: two blocks, one cut

Take vibrations 1 1 1 9 1 and the question `2 5 5`. The calm blocks are looms 1-3 and loom 5. The part starts at loom 2, so the first block counts only looms 2 and 3, which is 3 windows. Loom 5 adds 1. The answer is 4.

**Why this example?** It shows that the end block must be cut before counting.

### Brute force

For every question walk over the part and add the current run length at each loom. That is up to 2.5 billion steps.

### Optimal

Sort the questions by `x` and the looms by vibration. Before a question, switch on every loom with `v[i] ≤ x`. A new loom joins the runs on its left and right. A disjoint set stores the ends of each run, and a Fenwick tree stores `m(m+1)/2` at the first loom of each run. For a question, cut the run that holds `l` and the run that holds `r` by hand, and take all runs between them from the Fenwick tree.

## Writing The Solution

Read the input, call `calmWindows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:power-loom-calm-test-windows-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: forgetting that the runs at the two ends may continue outside the part.

**If looms only switch on, runs only merge: sort the questions so that this is true.**
