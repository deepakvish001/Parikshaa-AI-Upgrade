## Problem

**Count stretches with at least one cash bill where UPI bills are twice the cash bills.**

```text
Input   Output
5       3
UCUKU
```

With `U` worth +1, `C` worth -2 and `K` worth 0, the running total after 0 to 5 bills is 0, 1, -1, 0, 0, 1. Equal values form 4 pairs, and the card bill alone is one of them, so 3 remain.

## Understand The Problem

- The stretch must be consecutive.
- Card bills do not change the ratio.
- A stretch of only card bills has 0 UPI and 0 cash, but it is not neat.

> **Note:** "Twice as many" becomes "sum is zero" once every letter gets the right weight.

## Coming Up With The Solution

### Example 1: cards around one neat group

Take `KUUCK`. The totals are 0, 0, 1, 2, 0, 0. The value 0 appears four times, giving 6 pairs. Two of them are single card bills, the first and the last `K`. The answer is 4: `UUC` with or without the cards on either side.

**Why this example?** It shows both the zero-sum pairs and why the card-only ones must be removed.

### Brute force

Check each of the 20 billion stretches of a 200000 long string. Far too slow.

### Optimal

A stretch is balanced when the running total before it equals the total at its end. So while walking, add the number of earlier equal totals. A balanced stretch without cash has no UPI either, so it is made only of cards. Count these with the length of the current card run and subtract. The count can reach about 20 billion, so use 64-bit.

## Writing The Solution

Read the input, call `ratioStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:upi-twice-cash-bill-stretches-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the card-only stretches, or storing the count in a 32-bit `int`.

**A fixed ratio becomes a zero sum, and zero sums are pairs of equal prefix totals.**
