## Problem

**For each clipping, give the longest opening of the slogan with which it ends.**

```text
Input      Output
abab       4 2 2 2
xababaab
4
1 5
4 5
6 8
2 8
```

In the line `xababaab`, the longest opening ending at position 5 is `abab`. The clipping from 4 to 5 has only 2 letters, so the answer there is the border `ab`.

## Understand The Problem

- Only the right end and the length of the clipping matter.
- Openings that end at the same position are borders of the longest one.
- The line never changes.

> **Note:** Clipping the longest length to `r - l + 1` is wrong: that length may not be an opening that ends at `r`.

## Coming Up With The Solution

### Example 1: a periodic slogan

Take the slogan `aaaaaab` and a line that ends in `aaaaaa`. The state there is 6, with borders 5, 4, 3, 2, 1. A clipping of length 2 needs the answer 2. The period is 1, so one jump goes from 6 straight to 2.

**Why this example?** A walk over the borders takes four steps here and 100000 steps in the worst case.

### Brute force

Try each length from the largest down. That is up to 100000 lengths for each of 50000 clippings.

### Optimal

Run prefix-function matching once and store the state `k` at every position. For a clipping of length `lim`, go down the border chain until `k ≤ lim`. Let `d = k - pi[k]`. If `2d ≤ k`, then `k, k-d, k-2d, ...` are all borders down to `d + k % d`. If `lim` is in that range, jump to the largest such value at most `lim`. Otherwise jump to the border of `d + k % d`. Each jump shrinks `k` by a constant factor, so there are `O(log m)` of them.

## Writing The Solution

Read the input, call `clippingOpenings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:newspaper-clipping-ends-with-s-run]]

The time complexity is O(n + m + q log m) and the extra space is O(n + m).

Common mistake: continuing the progression below `d + k % d`, or forgetting to fall back after a full match.

**Borders of a periodic word come in arithmetic runs, so skip a run at once.**
