## Problem

**Find the run of frames with the largest value of S²/V among runs with a positive S.**

```text
Input         Output
5             32 3
3 -1 6 -6 2
1 1 4 1 1
```

Frames 1 to 3 give 64/6, which is larger than every other run, so the output is `32 3`.

## Understand The Problem

- `S` adds the extra light and `V` adds the noise of the same frames.
- Only positive `S` counts, so squaring cannot help a dark run.
- The answer must be exact, so fractions are compared by cross products.

> **Note:** The score is not additive, so Kadane's method on one array cannot find it.

## Coming Up With The Solution

### Example 1: a faint but long flare

Take light `3 3 3` with noise `1 1 1`. One frame scores 9, two score 18, and all three score 81/3 = 27. Length helps when the light is steady.

**Why this example?** It shows that neither the brightest frame nor the shortest run has to win.

### Brute force

Try all runs. For 60000 frames that is 1.8 billion runs, each with a big comparison.

### Optimal

Let point `k` be `(v_1 + … + v_k, a_1 + … + a_k)`. A run is `point j − point i` with `i < j`, and its score is `y²/x` with `y > 0`. This function is convex and grows with `y`, so the best difference is a vertex of the upper hull. Split the points at the middle and solve both halves. For crossing runs, the set "right point minus left point" has as its upper hull the Minkowski sum of the right upper chain and the reflected left lower chain. x is sorted already, so chains and the merge of their edges are linear. In all O(n log n).

## Writing The Solution

Read the input, call `clearestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flare-hunt-clearest-run-of-fra-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: guessing a ratio and repeating Kadane, which can stop at a local maximum.

**A convex score of two sums only needs hull vertices.**
