## Problem

**Make the largest number from digit stickers that cost exactly the budget.**

```text
Input               Output
10                  733
5 6 3 9 9 9 4 9 9
```

With 10 rupees the most stickers you can buy is three, using prices 3, 3 and 4. Those are digits 3, 3 and 7, written as 733.

## Understand The Problem

- `price[d]` is the price of one sticker of digit `d`, and each digit can be bought again and again.
- The money must be spent to the last rupee.
- The answer is text, and `0` means nothing fits.

> **Note:** A number with more digits is always larger, whatever the digits are. So length comes first, and only then the digits.

## Coming Up With The Solution

### Example 1: a short budget

Let digit 2 cost 2, digit 5 cost 3 and every other digit cost 9, with budget 7. Three stickers are possible as 2 + 2 + 3, and no four. The digits are 2, 2 and 5, so the answer is 522.

**Why this example?** The bigger digit 5 is not used twice, because two of them and a 2 would cost 8 rupees.

### Brute force

Try every count of every digit and keep the largest number. For a budget of 5000 the ways are astronomically many.

### Optimal

Fill `most[money]`, the largest count of stickers costing exactly that money, from 0 upward; mark the impossible amounts with -1. Then start at the budget and try digits 9 down to 1. A digit is right if the money left after it still reaches one sticker less than now. Take it and repeat until the money is gone.

## Writing The Solution

Read the input, call `largestNumber`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-largest-number-within-run]]

The time complexity is O(9 · budget) and the extra space is O(budget).

Common mistake: leaving impossible amounts as 0, which lets the walk stop with money unspent.

**First decide how long the answer is, then fill it from the left with the biggest digit you can.**
