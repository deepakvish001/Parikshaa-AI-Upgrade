## Problem

**Read a slip of clues and say if the cuts are fixed, impossible or partly free.**

```text
Input      Output
3          one 4.500000 2.500000
2 2        none
1 1 7      many 2
1 -1 2
2 2
1 2 4
2 4 9
2 3
1 1 0 5
2 2 0 10
```

The first slip fixes both cuts at 4.5 and 2.5. The second asks one sum to be 8 and 9 at once. The third says the same thing twice.

## Understand The Problem

- `m` clues are not `m` pieces of news: some repeat others.
- A contradiction wins over everything, also when there are fewer clues than cuts.
- The free number counts cuts, so it is measured against `n`.

> **Note:** The same three cases decide if a straight-line model has one best set of weights or endless equal ones.

## Coming Up With The Solution

### Example 1: a slip of three clues

Clues x + y = 3, x + 2y = 5 and 2x + 3y = 8. Take the first off the second: y = 2. Take twice the first off the third: y = 2 again. Take these apart: 0 = 0. Two rows were used for two cuts, so there is one answer: x = 1, y = 2. With a last target of 9 the end would be 0 = 1: none.

**Why this example?** It has a clue too many, and still one answer.

### Brute force

Cross-multiply in whole numbers, which is exact. The numbers gain digits at every step, so each step costs more than the one before.

### Optimal

Go through the columns. If the largest number left in a column is zero, skip the column but keep the row. Otherwise swap, divide and clear the column. Then check the left-over targets, and compare the rows used with `n`.

## Writing The Solution

Read the input, call `read_the_slip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n min(m, n)) and the extra space is O(m n).

Common mistake: Moving on to the next row after an empty column. That row's clue is then never used, and the count is wrong.

**Ask about contradictions first, then count the clues that say something new.**
