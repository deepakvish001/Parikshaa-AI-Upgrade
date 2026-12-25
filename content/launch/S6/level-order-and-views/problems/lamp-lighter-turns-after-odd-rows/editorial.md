## Problem

**List the lamps row by row, turning around only after a row with an odd number of lamps.**

```text
Input                    Output
10                       1 3 2 5 4 7 6
1 2 3 4 -1 -1 5 6 -1 7
```

The temple row has 1 lamp, which is odd, so row 1 is lit from the right: 3, 2. Rows 1 and 2 have 2 lamps, so the direction stays.

## Understand The Problem

- `-1` means there is no lane on that side.
- The first row is always lit from left to right.
- The direction is decided by the row just finished, not by the row number.

> **Note:** The direction of a row depends on all earlier row sizes, but one flag remembers everything you need.

## Coming Up With The Solution

### Example 1: rows of sizes one, two and three

Take `5 6 7 8 9 4`. Row 0 is 5, odd, so turn. Row 1 is lit as 7 6. It has 2 lamps, so stay turned. Row 2 is lit as 4 9 8. The answer is 5 7 6 4 9 8.

**Why this example?** It has an even row in the middle, where a plain zigzag goes wrong.

### Brute force

Collect all rows first. For each row, count how many earlier rows had an odd size, and reverse it if that count is odd. It is right but counts the same things again.

### Optimal

Go row by row. Keep a flag called backwards. Write the current row from the end if the flag is on, else from the start. After that, if the row size is odd, flip the flag. Then build the next row from left to right. Each lamp is written once.

## Writing The Solution

Read the input, call `lampOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lamp-lighter-turns-after-odd-r-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: flipping after every row, as in a normal zigzag. Even rows must not change the direction.

**Carry a small state across rows instead of using the row number.**
