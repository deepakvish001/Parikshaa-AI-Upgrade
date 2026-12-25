## Problem

**Count the groups of neighbouring dead sections inside a range for a given storm force.**

```text
Input         Output
6 3           2
5 2 6 3 1 7   1
1 6 4         0
2 5 7
3 3 6
```

For w = 4 the dead sections are 2, 4 and 5, so there are two groups. For w = 7 they are 2 to 5, one group. For w = 6 section 3 lives.

## Understand The Problem

- Dead means `a_i < w`.
- A stretch cut by the edge of the range still counts.
- Questions do not affect each other.

> **Note:** Counting a stretch by its first section turns a question about groups into a question about single positions.

## Coming Up With The Solution

### Example 1: one dip between two high sections

Take strengths 6, 2, 8. Section 2 starts a stretch for w from 3 to 6. For w = 7 section 1 is also dead, so section 2 no longer starts one. A range starting at section 2 with w = 7 still has one stretch, counted by the left edge.

**Why this example?** It shows both ends of the interval of w, and the special case at l.

### Brute force

Walk the range for every question: up to 900 million steps.

### Optimal

Inside l..r a stretch starts at l if a_l < w, and at i > l if a_i < w and a_{i-1} >= w. The second kind is possible only when a_{i-1} > a_i, and then exactly for w in (a_i, a_{i-1}]. Sort the questions by w. Switch a position on when w passes a_i and off when w passes a_{i-1}. A Fenwick tree counts the on positions in l+1..r.

## Writing The Solution

Read the input, call `deadStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dead-stretches-after-the-storm-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: summing from l instead of l+1 and also adding the edge term, which counts a stretch twice.

**Count a block by its first element.**
