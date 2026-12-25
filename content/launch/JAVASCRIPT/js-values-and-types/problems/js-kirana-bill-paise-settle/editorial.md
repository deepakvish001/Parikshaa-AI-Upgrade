## Problem

**For each bill, is the payment exact, too much or too little, and by how many rupees and paise?**

```text
Input               Output
3                   EXACT
2 0.30              CHANGE 3.50
0.10 0.20           SHORT 0.05
1 10.00
6.50
3 100.00
40.00 40.00 20.05
```

In the first bill the prices are 0.10 and 0.20. Added as floating numbers they give 0.30000000000000004, but counted in paise they give exactly 30, which matches the payment.

## Understand The Problem

- Every amount has two digits after the point, so every amount is a whole number of paise.
- The text `x` is never negative: the word in front says which way the money goes.

> **Note:** `toFixed` returns a string, so use it at the very end.

## Coming Up With The Solution

### Example 1: the ten rupee note

A customer pays 10.00 for items of 4.35 and 2.20. In paise these are 435 and 220, the bill is 655 and the payment 1000. The difference is 345, which is positive, so the answer is CHANGE 3.45.

**Why this example?** it shows the whole path from rupees to paise and back to text.

### Brute force

Split each amount at the point and add rupees and paise by hand with a carry. It is exact, but long, and there are many places to slip.

### Optimal

Binary floating numbers cannot hold most decimal fractions, so sums drift by a tiny amount. Multiply each amount by 100 and round it, because the product itself may be a little under the whole number. All sums stay far below the safe integer limit. Divide the difference by 100 and format it with `toFixed(2)`.

## Writing The Solution

Read the input, call `settle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: adding the rupees first and comparing with `===`, or using `Math.floor` to get paise.

**Count money in integers and format it only at the end.**
