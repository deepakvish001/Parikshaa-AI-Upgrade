## Problem

**Measure for each feature how far the new rides have moved from the old ones, and name the feature that moved most.**

```text
Input     Output
1         0.798991 0.245441
4 4 2 2   0
1 7
2 7
3 7
4 7
3 7
4 7
5 nan
5 7
```

In feature 0 the two low rides are gone, which gives 0.798991. Feature 1 only has one missing value more: 0.245441.

## Understand The Problem

- The bins belong to the old table; the new one is only counted in them.
- A value equal to an edge goes up into the higher bin.
- `N` includes the missing rows, for they are rows of the table.

> **Note:** A common habit is to look closer above 0.1 and to act above 0.25. These are habits, not laws: with few rides the number is large by luck alone.

## Coming Up With The Solution

### Example 1: riders in a cab

Old values 1, 1, 2, 3 and `b` = 2: the edge is at place 2, the value 2. Old counts are 2, 2, 0. New values 1, 1, 1, 1 give 4, 0, 0. With half a row more, 2.5, 2.5, 0.5 stand against 4.5, 0.5, 0.5, all over 5.5. The shift is 0.3636 · 0.5878 + 0.3636 · 1.6094 = 0.799.

**Why this example?** A bin became empty, and the half row keeps the logarithm finite.

### Brute force

Compare every value with every edge. With 20 bins it does 20 times the work.

### Optimal

Sort the old column without its missing values, take the edges and keep the different ones. A binary search finds the bins of a whole column, and one counting call fills the table, with the missing rows in the last bin. The formula is then one line.

## Writing The Solution

Read the input, call `moved_most`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) · f · log(n)) and the extra space is O(n + m).

Common mistake: Making new bins from the new rides. Each bin then holds about the same share again and the shift nearly vanishes.

**Keep the old ruler, count the new rides on it.**
