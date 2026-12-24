## Problem

**Pick matching stretches of at least k letters, in the same order, with the largest total length.**

```text
Input     Output
2         6
rsgmwrs
rsqgmrs
```

With k = 2 the pieces `rs`, `gm` and `rs` are in both diaries, giving 6.

## Understand The Problem

- A stretch is made of neighbouring letters in each diary.
- Every stretch has at least `k` letters.
- Stretches keep their order in both and never overlap.

> **Note:** With k = 1 this becomes the ordinary longest common list.

## Coming Up With The Solution

### Example 1: letters that match only one by one

Take k = 2, `rxsy` and `rs`. The letters r and s match, but they are not side by side in the first diary. So the answer is 0.

**Why this example?** It shows the difference between common letters and common stretches.

### Brute force

Try every skip and every equal stretch without storing results. The same positions are explored again and again.

### Optimal

Let `run[i][j]` count the equal letters ending at position i of `a` and j of `b`. Let `best[i][j]` be the answer for the two prefixes. It can skip the last letter of either diary. It can also end with a stretch of size s, when s is at least k and at most the run, giving `best[i - s][j - s] + s`. A stretch of 2k or more can be cut into two legal ones, so sizes up to 2k - 1 are enough. The work is n times m times k.

## Writing The Solution

Read the input, call `longestShared`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trek-diaries-shared-stretches-run]]

The time complexity is O(n · m · k) and the extra space is O(n · m).

Common mistake: taking only stretches of exactly k letters.

**A minimum run length needs a run counter and a few sizes to try.**
