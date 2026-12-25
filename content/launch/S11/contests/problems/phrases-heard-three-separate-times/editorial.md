## Problem

**Count the different phrases that have three copies with no shared letter.**

```text
Input      Output
abababab   4
```

In `abababab`, `ab` starts at 0, 2, 4 and 6, so three separate copies are easy. `aba` starts at 0, 2 and 4 only, and these overlap.

## Understand The Problem

- A phrase is counted once, however many times it appears.
- Copies may touch but may not share a letter.
- Three copies of a phrase of length `k` need starts that differ by at least `k`.

> **Note:** There can be over a billion substrings by position, so phrases must be handled in groups.

## Coming Up With The Solution

### Example 1: one letter repeated

Take `aaaaaaa`, seven letters. A phrase of length 2 can start at 0, 2 and 4. A phrase of length 3 would need 9 letters. So the answer is 2.

**Why this example?** It shows that the number of occurrences and the number of separate copies differ a lot.

### Brute force

Put every substring in a set and count its separate copies. With 50000 letters there are more than a billion substrings.

### Optimal

Sort the suffixes and compute the LCP of neighbours. Every LCP interval is a set of start positions shared by all phrases with a length in one range. Greedy is best for copies: take the first start, then the first start at least `k` later, then check for a third. Shorter lengths are always easier, so binary search the longest good `k` in the range. Build the sorted position lists from deep intervals upward, inserting the smaller list into the larger.

## Writing The Solution

Read the input, call `countPhrases`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:phrases-heard-three-separate-t-run]]

The time complexity is O(n log^2 n) and the extra space is O(n log n).

Common mistake: testing only that the last start is at least `2k` after the first; the middle copy may not exist.

**Group substrings with LCP intervals, then ask a monotone question about each group.**
