## Problem

**For each part `l..r`, count the different ORs of runs of neighbouring values inside it.**

```text
Input     Output
4 2       3
1 2 1 4   3
1 3
3 4
```

Looms 1 to 3 hold 1, 2, 1. Single looms give 1 and 2, and every longer strip gives 3, so there are 3 shades.

## Understand The Problem

- A strip is a run of neighbouring looms, and its shade is the OR of the run.
- Equal shades from different places count once.
- Shade 0 is a real shade.

> **Note:** There are about 800 million strips in a full row, so they cannot be listed one by one.

## Coming Up With The Solution

### Example 1: how the latest start is used

Take values 2, 1, 2. At right end 2 the shades are 1 (start 2) and 3 (start 1). At right end 3 they are 2 (start 3) and 3 (start 2). Shade 3 now has latest start 2, so it fits inside looms 2 to 3. That part has the shades 1, 2 and 3.

**Why this example?** It shows that the same shade can get a later start at a later right end.

### Brute force

For every question try every strip. Even the faster way, rebuilding the short lists for every question, takes billions of steps.

### Optimal

Fix the right end `r`. Moving the left end back only adds bits, so there are at most 21 different shades. Get them from the list of `r-1` by adding `a[r]`, and keep for each the largest start. For every shade store its largest start over all right ends so far. The shade fits in `l..r` exactly when that start is at least `l`. Keep one mark for each shade at that start in a Fenwick tree, move the mark when the start grows, and count the marks from `l` on.

## Writing The Solution

Read the input, call `shadeCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:thread-shade-strips-from-loom-run]]

The time complexity is O(n · B · log n + q log q), B = 20 bits and the extra space is O(2^B + n + q).

Common mistake: marking a shade at its first start and never moving the mark when a later start appears.

**When each right end has only a few different values, list them and keep for each value its latest start.**
