## Problem

**For each new sheet find the closest old sheet and how far it is, without running out of memory.**

```text
Input   Output
1       0 3.000000
2 3 2   2 2.000000
3 0
6 6
0 0
3 4
6 8
```

New sheet (6, 6) has gaps of 0 and 2 to old sheet (6, 8): 0 + 4 = 4, the smallest sum, and the root is 2.

## Understand The Problem

- The smallest sum of squares is also the smallest distance.
- Only `n · m` numbers are kept, never `n · m · d`.
- `argmin` returns the first smallest place, which is the tie rule.

> **Note:** The marks here are whole numbers, so equal distances are exactly equal. With decimals the pieces round a little, and a distance of 0 can come out as a tiny negative number; that is why the code cuts at 0.

## Coming Up With The Solution

### Example 1: one new sheet, one old sheet

New (3, 2), old (5, 4). Direct: 4 + 4 = 8. In pieces: 9 + 4 = 13, then 25 + 16 = 41, then the product 15 + 8 = 23. 13 + 41 - 46 = 8.

**Why this example?** Both ways give the same number, but the pieces never store the gaps.

### Brute force

Compare sheet by sheet and question by question: 1800 · 2000 · 100 = 360 million steps, too slow in Python.

### Optimal

Open the square: new squared plus old squared minus twice the product. Sum each over the questions. The first is a column, the second a row, the third a matrix product. Broadcasting joins them into an `(n, m)` table.

## Writing The Solution

Read the input, call `closest_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * m * d) and the extra space is O(n * m).

Common mistake: Making the array of all gaps with new axes. It is right for small classes and needs 2.9 GB for the big one.

**Open the square, and the big box of gaps is never built.**
