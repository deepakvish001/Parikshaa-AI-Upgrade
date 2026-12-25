## Problem

**Count the different runs that appear exactly `k` times in the log.**

```text
Input   Output
ababa   4
2
```

In `ababa`, the runs `b`, `ab`, `ba` and `aba` appear twice. `a` appears three times, so it does not count.

## Understand The Problem

- A run appears where a suffix starts with it.
- Overlapping appearances count.
- A run is counted once, however often it appears.

> **Note:** With `k = 1` on a long log the answer is near 5 billion. Use a 64-bit integer.

## Coming Up With The Solution

### Example 1: a run that is too frequent

Take `abab` with k 2. The sorted suffixes are `ab`, `abab`, `b`, `bab` and the neighbour LCPs are 2, 0, 1. The block `ab`, `abab` shares 2 letters and the next suffix shares nothing, so it adds 2: `a` and `ab`. The middle block shares 0. The block `b`, `bab` shares 1 and adds 1. The answer is 3.

**Why this example?** It shows that one block can stand for several runs of different lengths.

### Brute force

Count every run of every length in a map. For 100000 letters this copies about 10^14 letters.

### Optimal

In the sorted order of suffixes, all suffixes that start with a given run are next to each other. So a run that appears exactly `k` times matches a block of exactly `k` suffixes. The block shares `shared` letters, the smallest LCP inside it. A run longer than both outside LCPs cannot reach a neighbour. So the block gives `shared - outside` runs when this is positive. A sliding window minimum gives `shared` for every block.

## Writing The Solution

Read the input, call `countRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:announcer-lines-heard-exactly-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting that `k = 1` has no LCP inside the block. There the shared length is the length of the suffix.

**Exactly k means k neighbours inside and nobody else on either side.**
