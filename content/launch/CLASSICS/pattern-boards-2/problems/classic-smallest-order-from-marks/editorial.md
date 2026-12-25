## Problem

**Write the smallest list of seat numbers 1 to n that follows all rise and fall marks.**

```text
Input   Output
5       2 1 5 4 3
FRFF
```

With FRFF the first two seats fall, so they are 2 1. Seats 3, 4 and 5 form a long fall, so they are 5 4 3.

## Understand The Problem

- Every number from 1 to n is used exactly once.
- `R` means the next number is bigger, `F` means smaller.
- Smallest means the first place that differs has the smaller number.

> **Note:** With no falls the answer is just 1 to n, the smallest list there can be.

## Coming Up With The Solution

### Example 1: a fall in the middle

Take 4 seats with marks RFR. Push 1, and the mark is R, so pop 1. Push 2, and the mark is F, so wait. Push 3, and the mark is R, so pop 3 then 2. Push 4 and pop it. The list is 1 3 2 4.

**Why this example?** One short fall inside rises shows that only the falling part is turned round.

### Brute force

Try the n! permutations in dictionary order and stop at the first one that fits. It is fine for 8 seats and impossible for 100000.

### Optimal

Seats joined by F marks form a block that must go down. The earliest block should take the smallest numbers not used yet, written from high to low. So put the numbers on a stack one by one and empty it when the block ends, at an R or at the last number. Every number is pushed and popped once.

## Writing The Solution

Read the input, call `smallestOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-smallest-order-from-ma-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: swapping two seats once for each F. With two falls in a row one swap is not enough; the whole block must be reversed.

**A run of falls is a block of consecutive numbers, reversed.**
