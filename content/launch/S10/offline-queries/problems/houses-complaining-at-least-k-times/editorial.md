## Problem

**Count the houses with at least k complaints inside each stretch of the register.**

```text
Input       Output
5 2 2       2
7 9 7 9 4   1
1 5
2 4
```

Entries 1 to 5 are 7, 9, 7, 9, 4: houses 7 and 9 reach two. Entries 2 to 4 are 9, 7, 9: only house 9 does.

## Understand The Problem

- `k` is fixed for the whole input.
- A house adds at most 1 to an answer.
- All questions are known before printing.

> **Note:** For k = 1 this is the number of different houses in the stretch.

## Coming Up With The Solution

### Example 1: one busy house

Take the register 5, 5, 8, 5 and k = 2. After entry 2 the mark of house 5 is at position 1. After entry 4 it moves to position 2, and position 1 loses its mark. So the stretch 3..4 gives 0 and the stretch 2..4 gives 1.

**Why this example?** The mark must move, or old marks would count one house twice.

### Brute force

Count every stretch from scratch: 30000 questions of up to 30000 entries.

### Optimal

Fix the right end r. House h repeats in l..r exactly when its k-th latest entry up to r is at l or later. So keep one mark per house at that entry. A new entry moves only the mark of its own house. A Fenwick tree adds the marks from l to r. Sorting the questions by r makes this one pass.

## Writing The Solution

Read the input, call `repeatHouses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:houses-complaining-at-least-k-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: keeping a mark on every k-th entry, so a house with many entries is counted again and again.

**Turn "at least k copies in l..r" into "one special copy lies at l or later".**
