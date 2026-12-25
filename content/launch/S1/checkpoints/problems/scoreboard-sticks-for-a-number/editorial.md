## Problem

**Count the sticks needed to build the number n.**

```text
Input   Output
2048    22
```

The number 2048 has the digits 2, 0, 4 and 8. Their costs are 5, 6, 4 and 7, so the answer is 22.

## Understand The Problem

- `n` is the score to show.
- Each digit has its own fixed number of sticks from the table.
- No zeros are added in front of the number.

> **Note:** The number 0 still has one digit, so it is not free.

## Coming Up With The Solution

### Example 1: a three digit score

Take 315. The last digit is 5, which needs 5 sticks, and 31 is left. Then 1 needs 2 sticks, so the total is 7, and 3 is left. Then 3 needs 5 sticks and the total is 12.

**Why this example?** It shows the digits leaving from the right, one in each round.

### Brute force

Read the number as text and look up every character in a table. It works well, but hides how digits are taken out of a number.

### Optimal

Set the total to 0. Take `n % 10` as the last digit and choose its sticks with a switch. Add them, then divide n by 10. Repeat while n is above 0, checking after the first round so that 0 is handled.

## Writing The Solution

Read the input, call `stickCount`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scoreboard-sticks-for-a-number-run]]

The time complexity is O(d), d is the number of digits and the extra space is O(1).

Common mistake: using a plain while loop with `n > 0`. It prints 0 for the score 0.

**Use a loop that runs at least once when zero is a real input.**
