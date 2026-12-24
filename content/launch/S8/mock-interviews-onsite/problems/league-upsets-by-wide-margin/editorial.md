## Problem

**Count pairs where a team rated lower by more than D finished higher.**

```text
Input       Output
5 2         3
4 9 5 8 3
```

4 finished above 9 and 8, and 5 finished above 8. That makes 3 upsets.

## Understand The Problem

- The list is the final table, best place first.
- The pair needs the lower place to have a rating larger by more than `D`.
- The count can reach about 5 billion.

> **Note:** The gap must be strictly larger than D.

## Coming Up With The Solution

### Example 1: a short table

Take D = 1 and ratings 3, 6, 4, 8. For 6, one earlier rating is below 5. For 4, none is below 3. For 8, all of 3, 6 and 4 are below 7. The answer is 4.

**Why this example?** It shows that each team only asks about the teams above it.

### Brute force

Compare every pair. With 100000 teams that is about 5 billion comparisons.

### Optimal

Go down the table. The team now read forms an upset with each earlier team whose rating is below `value − D`. A Fenwick tree over the sorted distinct ratings answers that count and takes a new rating, both in logarithmic time. Query first and insert after, so a team never counts itself.

## Writing The Solution

Read the input, call `countUpsets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:league-upsets-by-wide-margin-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: storing the answer in int, or counting a gap of exactly D.

**To count pairs with a margin, walk once and ask a tree about what came before.**
