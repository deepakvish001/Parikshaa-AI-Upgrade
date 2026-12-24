## Problem

**Count the numbers from lo to hi with no equal neighbour digits and a digit sum divisible by k.**

```text
Input         Output
1000 1035 4   7
```

From 1000 to 1035 the digit sum must be 4, 8 or 12. Numbers like 1003 or 1007 are thrown out because of the double 0.

## Understand The Problem

- Leading zeros are not part of the number, so 7 is just one digit.
- Both ends count.
- The answer can be close to 10^18, so use 64 bits.

> **Note:** A range is easier as two prefixes: count up to hi and take away the count up to lo - 1.

## Coming Up With The Solution

### Example 1: numbers up to 34

Let N = 34 and k = 5. One-digit numbers: only 5 has sum 5. Two digits: below 30 we have 14, 19, 23, 28, and from 30 to 34 we have 32. So the count is 6. In the DP, first digits 1 and 2 are free, and the first digit 3 is tight.

**Why this example?** It has short numbers, free numbers and numbers that follow N.

### Brute force

Check each number in the range one by one. With 10^18 numbers this never ends.

### Optimal

Walk through the digits of N from the left. Keep a table: how many prefixes already smaller than N have remainder r and last digit a. For the next digit, extend each with any digit other than a. At each step also add shorter numbers starting fresh with 1 to 9, and the prefixes that drop below N now. The tight prefix stays alive only while N itself has no double digit. At the end, add the row for remainder 0, plus 1 if N is lucky.

## Writing The Solution

Read the input, call `luckyBills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shop-bill-numbers-digit-rule-run]]

The time complexity is O(19 · k · 100) and the extra space is O(k · 10).

Common mistake: letting a number start with 0, which would count 5 again as 05 and break the neighbour rule.

**Count up to N, digit by digit, keeping only what the future needs.**
