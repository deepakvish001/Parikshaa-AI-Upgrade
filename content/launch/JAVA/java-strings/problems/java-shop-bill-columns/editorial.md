## Problem

**How do you print a bill whose columns always line up?**

```text
Input           Output
2               001|rice....|...2|....91.00|
A rice 2 4550   002|soap....|...1|....30.00|
A soap 1 3000   TOTAL...............121.00|
                TOTAL.................0.00|
```

Rice costs `2 * 4550 = 9100` paise, shown as `91.00` in a column 9 wide. The total line adds both rows of `A`, and `B` shows `0.00`.

## Understand The Problem

- Width is a minimum: a longer number pushes the column.
- The precision in `%.8s` is what cuts a long name.

> **Note:** each counter has its own row numbers and its own sum.

## Coming Up With The Solution

### Example 1: a long name and a small price

Take `matchsticks`, 4 pieces at 25 paise, as the first row. The number becomes `001`. The name is cut to `matchsti`. The quantity is `4` with three spaces before it. The amount is `100` paise, written `1.00` with five spaces before it.

**Why this example?** it shows zero padding, cutting and right alignment in one row.

### Brute force

Count the letters of every part yourself and add spaces in a loop. It can be made right, but one wrong count breaks the column.

### Optimal

One format string states all four widths. Keep the sum in paise in a `long`, because 300 rows of almost ten crore paise pass the limit of `int`. Divide by `100.0` only for printing. `Locale.ROOT` makes sure the decimal mark is a point, whatever language the computer is set to.

## Writing The Solution

Make one `Bill`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing `%-8s`, which pads but never cuts, so one long item name moves every later column.

**Say the widths once in the format string and let Java do the padding.**
