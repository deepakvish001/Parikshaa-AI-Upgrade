## Problem

**For a banner given as runs, count its mirror pieces and find the longest one.**

```text
Input   Output
4       13 5
c 1
a 2
b 1
a 3
```

`caabaaa` has 11 pieces inside single runs. Around the `b` the pieces `aba` and `aabaa` add 2, giving 13, and `aabaa` is the longest with 5.

## Understand The Problem

- The banner can be 2 billion letters long, so it cannot be printed in memory.
- There are at most 100000 runs.
- Neighbouring runs have different letters.

> **Note:** The count can reach about 2·10^18, so it needs a 64-bit integer.

## Coming Up With The Solution

### Example 1: a mirror of runs

Take runs `x 2`, `y 1`, `x 5`. Inside runs there are 3 + 1 + 15 = 19 pieces. Around `y`, the two `x` runs differ in length, so no full layer matches. A partial layer of min(2, 5) = 2 letters fits, giving 2 more pieces, the longest with 5 letters.

**Why this example?** Unequal neighbours show why the last layer is only as deep as the shorter run.

### Brute force

Print the banner and test every block. For 2 billion letters this is impossible.

### Optimal

Inside a run of length `a` there are `a(a+1)/2` pieces. A piece that leaves its run has different letters at the run's two borders, so those borders must mirror each other: its middle is the middle of the run. From there, whole runs must match in letter and length, which is a palindrome of pairs; the mirror trick finds all such radii in O(m). After `r` matched pairs, if the next two runs share the letter, `min` of their lengths still fits. Every extra letter per side is one piece, so add `extra` to the count, and the longest there is `a + 2·extra`.

## Writing The Solution

Read the input, call `bannerMirrors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:banner-printed-in-letter-runs-run]]

The time complexity is O(m) and the extra space is O(m).

Common mistake: forgetting the last partial layer, or matching runs by letter only.

**With runs, only the middle of a run can reach beyond it.**
