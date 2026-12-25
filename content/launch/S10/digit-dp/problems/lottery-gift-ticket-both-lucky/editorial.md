## Problem

**Count the x from lo to hi where the digit sums of both x and x + k are divisible by m.**

```text
Input       Output
1 100 1 4   2
```

With k = 1 and m = 4, only tickets that end in one 9 can work, and 39 and 79 are the two of them below 100.

## Understand The Problem

- The gift `x + k` is fixed once x is chosen.
- It can be longer than x, and longer than hi.
- We count x, not pairs of digit sums.

> **Note:** x + k is at most 2·10^18, which still fits in 64 bits.

## Coming Up With The Solution

### Example 1: k = 1

Take x = 58 and k = 67. The digit sums are 13 and 13. Adding gives 125, with a carry in both places, so two carries. The formula gives 13 + 13 - 18 = 8, and 1 + 2 + 5 is 8.

**Why this example?** It shows that only the number of carries is needed, not the digits of x + k.

### Brute force

Add k to every x and sum the digits. Up to 10^18 tickets this is impossible.

### Optimal

Every carry turns ten units into one, so it lowers the digit sum by 9. So the sum of x + k is known from the sum of x, the sum of k and the carry count. Go from the lowest digit upwards. The state is the carry, the number of carries, the sum of x modulo m, and whether x's lower part is larger than the bound's lower part. At each new digit a larger digit of x decides it, a smaller one too, and an equal one keeps the old answer. Run it over the longer of n and k.

## Writing The Solution

Read the input, call `luckyPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-gift-ticket-both-lucky-run]]

The time complexity is O(19 · 20 · m · 10) and the extra space is O(20 · m).

Common mistake: stopping at the length of the bound, which drops the upper digits of a long k.

**Adding a fixed number is a carry state, and each carry costs 9 in the digit sum.**
