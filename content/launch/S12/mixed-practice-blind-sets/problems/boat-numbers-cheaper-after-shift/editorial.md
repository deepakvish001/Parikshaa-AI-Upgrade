## Problem

**Count the numbers x in a range for which x + k costs less to paint than x.**

```text
Input                 Output
6 2 5 5 4 5 6 3 7 6   3
6 11 1
```

Adding 1 to 6, 8 and 10 gives 7, 9 and 11, and each of these is cheaper to paint. The other three numbers of the range get more expensive.

## Understand The Problem

- The price looks only at the digits that are written, so there are no leading zeros.
- `x + k` can be longer than `x`.
- A range can hold 10^18 numbers.

> **Note:** The answer is the count up to `hi` minus the count up to `lo - 1`.

## Coming Up With The Solution

### Example 1: a carry at work

Take x = 58 and k = 67. The lowest place gives 8 + 7 = 15, so the new digit is 5 and the carry is 1. The next place gives 5 + 6 + 1 = 12, so the digit is 2 with carry 1. Here x ends, and the rest of the new number is 0 + 1 = 1. So the new number is 125.

**Why this example?** The new number is one digit longer than the old one, and its top part comes only from k and the carry.

### Brute force

Check every number of the range and add up its digits twice. With 10^18 numbers this never ends.

### Optimal

Add from the lowest place and keep three things: the carry, whether the digits of x chosen so far are still at most those of N, and the difference of the two prices. When the digit just chosen is non-zero, x may end there. Then the higher part of x + k is k without its lower digits plus the carry, so its price is known at once and the number can be counted if the difference is negative. This counts every x exactly once.

## Writing The Solution

Read the input, call `cheaperBoats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:boat-numbers-cheaper-after-shi-run]]

The time complexity is O(19 · 4 · 343 · 10) and the extra space is O(4 · 343).

Common mistake: stopping at the top digit of x and forgetting the digits of k above it, or charging for leading zeros.

**Adding a constant is a digit DP with the carry in the state.**
