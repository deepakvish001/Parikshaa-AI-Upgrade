## Problem

**For every position of the phrase on the recording, find the sum of the absolute pitch differences.**

```text
Input         Output
6 3           2 3 4 1
1 3 2 2 4 1
2 3 1
```

The recording is 1 3 2 2 4 1 and the phrase is 2 3 1. Its four windows give gaps 2, 3, 4 and 1, each added place by place.

## Understand The Problem

- `recording[i]` and `phrase[j]` are pitches from 1 to 10.
- Start `s` compares `phrase[j]` with `recording[s+j]` for every `j`.
- There are `n−m+1` starts, and all their gaps are printed.

> **Note:** The pitches are tiny, while `n` and `m` are large. That is the door to the solution.

## Coming Up With The Solution

### Example 1: three notes against two

Take the recording 5 2 4 and the phrase 3 3. The window 5 2 has gap 2 + 1 = 3. The window 2 4 has gap 1 + 1 = 2. With the formula, the first window is (5+2) + (3+3) − 2·(3+2) = 3, the same.

**Why this example?** It shows that the window totals are easy, and only the sum of the smaller notes needs real work.

### Brute force

Compare the phrase with each window note by note. With `n = 120000` and `m = 60000` that is about 3.6 billion steps.

### Optimal

Use |a − b| = a + b − 2·min(a, b). The sum of `a` over a window comes from prefix sums, and the sum of `b` never changes. For the minimum, min(a, b) equals the number of levels L from 1 to 10 where both a ≥ L and b ≥ L. For one level, write 1 where the note reaches L and 0 elsewhere. Reverse the phrase array and multiply the two arrays as polynomials. The coefficient at `m−1+s` counts the common places of start `s`. Add this over the ten levels. All numbers stay below the modulus 998244353, so the NTT answers are exact.

## Writing The Solution

Read the input, call `pitchGaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:practice-recording-total-pitch-run]]

The time complexity is O(10 · n log n) and the extra space is O(n).

Common mistake: taking the absolute difference of the window totals. A higher note and a lower note then cancel, and the gap looks smaller than it is.

**With a small value range, cut the values into yes/no layers and let each layer be one convolution.**
