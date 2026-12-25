## Problem

**How do you work out each bill when some boxes are blank and each column has its own default?**

```text
Input   Output
1       3 80 0 120
3 40
2 40
- 40
3 -
```

The first row is complete, 2 × 40 = 80. The second has no plates, so 0 × 40 = 0. The third has no rate, so 3 × 40 = 120 with the usual rate.

## Understand The Problem

- A blank `plates` becomes 0.
- A blank `rate` becomes `usual`, which changes from sheet to sheet.
- A written 0 is a real value and must stay.

> **Note:** the default is a rule of the warden, not something to guess from the other rows.

## Coming Up With The Solution

### Example 1: a free meal and a blank rate

Take `usual = 20` and the rows (2, 0) and (3, blank). Filling gives (2, 0) and (3, 20): only the blank changed. The bills are 2 × 0 = 0 and 3 × 20 = 60.

**Why this example?** it shows that a zero rate and a missing rate lead to different bills.

### Brute force

Loop over the rows, test each box, pick the default and multiply. It is correct and linear, but it repeats in Python what pandas does for a whole column in one step.

### Optimal

`df.fillna` accepts a dictionary that names one value per column, so one line applies both rules. It returns a new frame and leaves the old one alone. Then multiply the two columns. A column that had `NaN` holds decimals, so convert the product with `astype(int)` and return it with `tolist`.

## Writing The Solution

Read the input, call `fill_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing `fillna(0)` for the whole frame, which makes unknown rates free; or filling a rate with the average of the column.

**Each column can need its own default; say them all in one `fillna`.**
