## Problem

**Draw the best line through the sales, with old days counting less, and read tomorrow off it.**

```text
Input      Output
2          17.897436 1.435897 1.467599
3 3        40.000000 0.000000 0.000000
1 4 7
10 10 17
1 5
12
40
```

The flat start pulls the line down, but the last day counts as much as the other two and more, so the slope is 1.436 and not the 1.167 of a plain fit.

## Understand The Problem

- Age is counted in days, so closed days make older rows weaker.
- Only the ratio of the shares matters; multiplying all by 3 changes nothing.
- The miss uses the same shares as the line.

> **Note:** A short half-life follows a turn quickly but jumps with every odd day. A long one is calm but late.

## Coming Up With The Solution

### Example 1: two days at one height, then a jump

Days 1, 2, 3 with sales 4, 4, 8 and shares 1, 1, 2 (any scale). Mean day 9/4, mean sale 6. Gap products add up to 2.5 + 0.5 + 3 = 6, squared gaps to 25/16 + 1/16 + 18/16 = 2.75. The slope is 2.18, and day 4 gets 6 + 2.18 × 1.75 = 9.82.

**Why this example?** The numbers are small enough to check on paper.

### Brute force

Exact fractions never lose a digit, but the numbers grow long and slow with 40,000 rows.

### Optimal

Count days from today, so today is 0 and tomorrow 1. Divide the shares by their sum. Means, slope and miss are then a few dot products over all rows at once.

## Writing The Solution

Read the input, call `tomorrow_sale`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Multiplying both sides of a row by its share and calling a plain fit. Squaring counts the share twice; the square root of the share is right there.

**A share changes what "average" means, and the rest of the line stays as you know it.**
