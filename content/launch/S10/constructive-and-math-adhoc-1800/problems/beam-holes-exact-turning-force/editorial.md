## Problem

**Order the stones `1..n` in the holes so that the sum of hole times weight is exactly `t`, or report that it cannot be done.**

```text
Input   Output
9 190   6 7 8 5 4 3 9 2 1
```

190 lies between the reversed order, 165, and the sorted order, 285, so an order exists and one of them is printed.

## Understand The Problem

- The sorted order gives the largest pull, the reversed order the smallest.
- For 3 holes the values are 10, 11, 13 and 14: 12 is missing.
- From 4 holes on there are no gaps.

> **Note:** `t` can reach about `3·10^14`, so it needs a 64-bit number.

## Coming Up With The Solution

### Example 1: six holes

Take 6 holes and `t = 80`. The limits are 56 and 91. The heaviest stone in hole 6 leaves 44 for five holes with stones 1 to 5, whose range is 35 to 55, so it fits. Then stone 5 in hole 5 would leave 19 for four holes, below their smallest value 20. So hole 5 takes stone 1, and the stones left are 2 to 5. Removing the 1 added to each of the four holes leaves 44 - 5 - 10 = 29 for stones numbered 1 to 4.

**Why this example?** It uses both choices, and shows how the remaining stones are renumbered.

### Brute force

Try every order of the stones. There are n! orders, far too many beyond about 10 stones.

### Optimal

Look at the last hole of `s` holes. Heaviest stone there: it uses `s·s`, and the other holes hold stones `1..s-1`. Lightest stone there: the others hold `2..s`, which is the same as `1..s-1` plus one extra in each hole. The two ranges of totals overlap when `s ≥ 5`, so together they cover every value. So take the heaviest if the remainder is at least the smallest value for `s-1`, else take the lightest and remember that all later stones shift up by one. The last four holes are solved by trying all orders.

## Writing The Solution

Read the input, call `placeStones`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:beam-holes-exact-turning-force-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: believing that every value in the range works, even for three holes.

**When two choices give overlapping ranges, you can walk down one hole at a time.**
