## Problem

**Sum the longest run of free posts over every way of choosing `k` of `n` posts.**

```text
Input   Output
5 3     14
```

With 5 posts and 3 boats there are 2 free posts. They touch in 4 of the 10 choices and are apart in 6, so the sum is 14.

## Understand The Problem

- Boats are identical, only the set of posts matters.
- Both ends of the quay count as runs.
- The number of choices is huge, so work modulo a prime.

> **Note:** With one boat and 4 posts the gaps are 3, 2, 2, 3.

## Coming Up With The Solution

### Example 1: two boats on five posts

Put 2 boats on 5 posts: 3 free posts split into 3 runs. All three in one run happens 3 ways, split as 2 and 1 happens 6 ways, and 1, 1, 1 happens once. The sum is `9 + 12 + 1 = 22`.

**Why this example?** It shows that the gap is the largest of `k + 1` parts of the free posts.

### Brute force

Make all `C(n, k)` choices and measure each. This is impossible beyond a few dozen posts.

### Optimal

A gap is the number of values `L ≥ 0` that are smaller than it. So the answer is the sum over `L` of the choices with gap above `L`. That is all choices minus those where every run is at most `L`. The free posts `s = n − k` are split into `k + 1` runs. Force `j` chosen runs to have at least `L + 1` posts, remove them, and split the rest freely: `C(s − j(L+1) + k, k)`. Alternate the signs. The loop over `j` stops at `s / (L+1)`, so the total is a harmonic sum.

## Writing The Solution

Read the input, call `gapTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:quay-longest-empty-stretch-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting only the `k − 1` runs between boats.

**For a maximum, count how often it stays below a limit.**
