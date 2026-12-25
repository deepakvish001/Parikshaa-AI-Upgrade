## Problem

**Make the number on the board as large as possible with at most one swap of two digits.**

```text
Input   Output
2736    7236
```

In `2736` the first digit 2 is smaller than the 7 after it, so putting 7 first is the best possible start.

## Understand The Problem

- At most one swap, so no swap is allowed too.
- The leftmost digit decides the most, so improve the earliest position you can.
- When the digit to bring forward repeats, which copy you take changes the answer.

> **Note:** The number is given as a string because it can have 100000 digits.

## Coming Up With The Solution

### Example 1: a repeated largest digit

For `3434`: the first digit 3 has 4 after it. The two 4s are at places 1 and 3. Taking the last one gives `4433`, taking the first gives only `4334`.

**Why this example?** It shows why the rightmost copy wins.

### Brute force

Try all pairs of positions and compare the strings. For 100000 digits there are about five billion pairs.

### Optimal

Go from right to left and keep the position of the largest digit seen; keep the earlier one on a tie, which is the rightmost. When a digit is smaller than that largest, remember the pair. The last pair remembered has the leftmost position. Swap it.

## Writing The Solution

Read the input, call `bestPrice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-shop-price-digit-swap-run]]

The time complexity is O(L) and the extra space is O(L).

Common mistake: taking the first copy of the largest digit, or checking only the first tile.

**Fix the leftmost weak digit with the farthest best digit.**
