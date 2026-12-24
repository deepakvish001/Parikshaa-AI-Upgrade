## Problem

**List the corners row by row, with rows 1, 3, 5 and so on written right to left.**

```text
Input             Output
7                 1 3 2 4 5
1 2 3 4 -1 -1 5
```

The chowk is 1. Row 1 is 2 3, written as 3 2. Row 2 is 4 5, kept as it is.

## Understand The Problem

- `-1` means no lane on that side.
- The chowk is row 0 and is written first.
- All corners are printed on one line.

> **Note:** Turning changes only the writing order. The next row is still built from left to right.

## Coming Up With The Solution

### Example 1: three rows, full at the top

Take `8 1 2 3 4 5 6`. Row 0 is 8. Row 1 is 1 2, written 2 1. Row 2 is 3 4 5 6, written as it is. The answer is 8 2 1 3 4 5 6.

**Why this example?** The last row is wide, so a wrong direction shows at once.

### Brute force

Collect the rows first, then reverse the odd ones and join them. It costs the same here, only with one extra pass over the data.

### Optimal

Keep the current row in left to right order and a flag saying if this row is backwards. Write the row from the end when the flag is on, else from the start. Then build the next row from left to right and flip the flag.

## Writing The Solution

Read the input, call `sweepOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sweeper-turns-back-each-villag-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: pushing children in reverse on backward rows. Then the next row is scrambled.

**Keep the data in one order and change only how you read it.**
