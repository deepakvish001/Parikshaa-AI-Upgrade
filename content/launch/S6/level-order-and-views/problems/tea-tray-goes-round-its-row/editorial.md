## Problem

**For each question, find who holds the tray after k passes inside one row.**

```text
Input            Output
7                3 6 4 1
1 2 3 4 5 -1 6
4
2 1
4 2
6 4
1 7
```

The first question starts at 2 in the row 2 3 and passes once, giving 3. The head is alone in his row, so seven passes return to 1.

## Understand The Problem

- A row is all employees at the same depth.
- The pass after the rightmost goes to the leftmost.
- Questions do not change anything for later ones.

> **Note:** k can be a billion, so the passes cannot be done one by one.

## Coming Up With The Solution

### Example 1: a row of three people

Take a row `8 3 6` and a question: 3 has the tray and passes it 5 times. 3 is at place 1. Then (1 + 5) % 3 = 0, so 8 has it.

**Why this example?** The number of passes is larger than the row, so the tray goes round.

### Brute force

For every question, search for the row that has x and move one seat at a time. Even after taking the remainder, a long row costs too much for many questions.

### Optimal

Walk the tree row by row once. Keep each row as a list and remember for every employee the row number and the place in it. For a question, add k to the place and take the remainder by the row size. That index gives the answer straight away.

## Writing The Solution

Read the input, call `teaHolders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tea-tray-goes-round-its-row-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: passing the tray one time for every pass, or stopping at the end of the row.

**Going round a list k times is one remainder.**
