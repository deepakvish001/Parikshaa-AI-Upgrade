## Problem

**Trade cloves for `n` days inside the stock limits of each night, with the largest profit.**

```text
Input             Output
4                 42
5 10 2 8 0 4 1
3 20 3 15 1 4 1
2 12 2 25 0 5 2
0 9 4 18 0 5 0
```

The room holds only 4 kg, so the cheap day gives 4 kg and not 5. The sum is 119 - 64 - 13 = 42.

## Understand The Problem

- The limits hold at night, after the trades of the day.
- The night cost depends on the stock that stays.
- If a limit cannot be kept, the word is printed and not a number.

> **Note:** Buying and selling on the same day is allowed, so the order of the two does not matter.

## Coming Up With The Solution

### Example 1: one day of steps

Take one day with `a = 3`, `p = 4`, `b = 2`, `s = 9`, `lo = 1`, `hi = 2` and `h = 0`. Selling 2 kg moves the smallest stock to -2, with 18 rupees. The steps are -4, -4, -4, -9, -9. The cut at 1 takes the first three steps: 18 - 12 = 6. The cut at 2 leaves one step. So with 1 kg in the room the profit is 6.

**Why this example?** A stock below 0 is allowed for a moment, and the cut repairs it.

### Brute force

Keeping the best profit for each stock, and trying each amount, takes about 10^10 steps a day.

### Optimal

Let `f(x)` be the best profit with `x` kilograms in the evening. By induction `f` is concave: a day of trading merges sorted lists of steps, and the limits only cut. A step that is taken at `lo` is the cheapest way to have one more kilogram: buy it, or give up a sale. Two heaps over the same entries with counts give both ends, and one shared number lowers all steps for the night cost. No more stock at the end is ever better, so the answer is the value at the smallest stock.

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clove-cold-room-least-and-most-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Letting extra stock vanish when `hi` is small. Then the answer is `IMPOSSIBLE`.

**A concave function is a sorted list of steps, and a greedy only touches its ends.**
