## Problem

**Cut the line into days of L to R orders so that the sum of the daily maxima is smallest.**

```text
Input         Output
6 2 3         17
4 2 9 8 3 5
```

With days of 2 or 3 orders, putting the thick 9 at the end of the first day and the 8 at the start of the second gives 9 + 8.

## Understand The Problem

- The days take orders in the given line, without skipping.
- The price of a day is its largest thickness, not the sum.
- Some n cannot be written as a sum of legal day sizes; then print `-1`.

> **Note:** The window of starts has both a near end L and a far end R.

## Coming Up With The Solution

### Example 1: a thick cloth at both ends

Take 4 orders 7, 1, 1, 7 with days of exactly 2. There is one way, costing 7 + 7 = 14. With days of 1 to 4 orders one day of all four costs 7.

**Why this example?** It shows that joining orders can hide small ones behind a large one, and that the limits change the answer.

### Brute force

Try every place of the next cut. The number of cuts grows like 2^n, and even the direct DP over all starts takes about n times R steps.

### Optimal

`dp[i] = min over j in [i-R, i-L] of dp[j] + max(a[j+1..i])`. Keep a stack of positions whose values decrease: each stack block of j shares one maximum. When a[i] is at least the top, pop it and add the difference to its block. Store `dp[j] + max` in a segment tree, put a new j when `j = i - L`, and take the minimum of the window.

## Writing The Solution

Read the input, call `minCharge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-daily-lots-thickest-clo-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using a plain deque, as if the price only grew with the window. The best start can be anywhere inside it.

**When a new element changes a maximum, it changes whole blocks, and a tree can add to a block.**
