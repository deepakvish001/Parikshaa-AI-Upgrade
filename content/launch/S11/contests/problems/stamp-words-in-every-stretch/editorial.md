## Problem

**Count the different words that lie inside every stretch of k letters.**

```text
Input    Output
6 4      6
abcabc
```

The word abc starts at bricks 1 and 4, so the middle stretch bcab misses it. The six words of length 1 and 2 are in all three stretches.

## Understand The Problem

- The word must lie wholly inside the stretch.
- There are `n - k + 1` stretches.
- Each word counts once, however often it occurs.

> **Note:** If a word is sure, every part of it is sure too.

## Coming Up With The Solution

### Example 1: a wide gap in the middle

Take `ababbab` with k = 4. The word `aba` ends only at place 3, so the stretch that starts at place 2 misses it. The word `b` ends at 2, 4, 5 and 7: its gaps are at most 2, so it is sure.

**Why this example?** It shows that the first and last places are not enough; the gaps matter too.

### Brute force

Check every substring against every stretch. With 50000 letters there are over a billion substrings.

### Optimal

A word of length `L` with ends `e1` to `et` is sure when `e1 ≤ k`, `et ≥ n - k + L` and every gap between neighbouring ends is at most `k - L + 1`. All words of one suffix automaton state have the same ends, and their lengths form a range. So each state allows lengths up to the smallest of its own length, `k - gap + 1` and `et - n + k`. A segment tree of ends keeps first, last and widest gap, and merging them up the suffix links costs O(n log n) in all.

## Writing The Solution

Read the input, call `countWords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stamp-words-in-every-stretch-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: checking only the gaps and forgetting the two ends of the row, or losing the gap between two merged halves.

**"In every window" means a small first place, a large last place and no wide gap.**
