## Problem

**For each section and gap, count the starting years of trios with equal gaps.**

```text
Input          Output
6 4            4
7 3 5 11 9 1   1
1 6 2          0
1 5 4          1
1 2 2
2 6 4
```

Trays 1 to 5 hold 7, 3, 5, 11, 9. With gap 4 the years 3, 7, 11 are all there, so 3 is a start. No other year works.

## Understand The Problem

- The count is over years `a`, not over choices of coins.
- The gap `d` changes from question to question.
- All three years must lie inside trays `l` to `r`.

> **Note:** Because `d` is different each time, the answer cannot be kept up to date one coin at a time.

## Coming Up With The Solution

### Example 1: shift and compare

Write the present years 2, 4, 6, 7 as ones in a row. Shifted down by 2, a one at place a means a + 2 is present: places 0, 2, 4, 5. The AND with the row leaves 2 and 4. Shifted by 4 the places are 0, 2, 3; the AND leaves 2. Only the trio 2, 4, 6 exists.

**Why this example?** It shows that one AND answers the question for every starting year at once.

### Brute force

For every question, mark the years of the section and test each. That is 40000 trays times 30000 questions, over a billion steps.

### Optimal

Process the questions in Mo order and keep a count for each year. A bit of the set is 1 while that count is above 0, so a move costs O(1). For a question, take the set, AND it with itself shifted by d and by 2d, and count the ones. The bits sit in words of 64, so one question costs about 1600 word steps. Python does the same with one big integer.

## Writing The Solution

Read the input, call `trioCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:equal-gap-year-trios-in-sectio-run]]

The time complexity is O(n · √q + q · V / 64), V = 10^5 and the extra space is O(n + V).

Common mistake: clearing the bit when one coin leaves while another coin of the same year stays.

**When the pattern is given in the question, check all values together with a bit set.**
