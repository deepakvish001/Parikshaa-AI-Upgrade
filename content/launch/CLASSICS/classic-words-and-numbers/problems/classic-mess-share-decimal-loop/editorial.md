## Problem

**Write a / b exactly, with the repeating digits in brackets.**

```text
Input   Output
5 14    0.3(571428)
```

5 < 14, so the whole part is 0. The remainders 5, 8, 10, 2, 6, 4, 12 give the digits 3, 5, 7, 1, 4, 2, 8, and then 8 returns. The loop begins at its first visit.

## Understand The Problem

- The bracket holds the shortest block, started as early as possible.
- The minus sign depends on the two signs, not on the whole part.
- A finite result has no brackets.

> **Note:** There are only `|b|` possible remainders, so the answer has at most about `|b|` digits after the point.

## Coming Up With The Solution

### Example 1: a late start of the loop

Take 7/12. The whole part is 0, remainder 7. 70 gives 5 and leaves 10. 100 gives 8 and leaves 4. 40 gives 3 and leaves 4 again. So the 3 repeats: `0.58(3)`.

**Why this example?** The loop does not start right after the point, and only the remainders show where it does.

### Brute force

Count the factors 2 and 5 of the reduced denominator to get the digits before the loop, find the order of 10 for the rest, and divide a very large number. It is correct but needs big integers.

### Optimal

Take the sign, then absolute values. Print `a / b` and keep `rest = a % b`. While `rest` is not 0 and not seen, note its position, multiply by 10, output `rest / b`, and keep `rest % b`. If it stopped on a seen remainder, open the bracket at that position. A map or an array of size `b` makes each check instant.

## Writing The Solution

Read the input, call `toDecimal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-share-decimal-loo-run]]

The time complexity is O(|b|) and the extra space is O(|b|).

Common mistake: detecting the loop by a repeated digit instead of a repeated remainder.

**In long division the remainder is the whole state; when it repeats, everything repeats.**
