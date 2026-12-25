## Problem

**How do you read a sheet so that codes keep their zeros and unknown fares stay unknown?**

```text
Input                Output
1                    101 12.50 125.00
2                    205 20.00 80.00
route,tickets,fare   TOTAL 205.00
101,10,12.50
205,4,20.00
```

Both rows are clean, so each amount is tickets times fare and the total is their sum.

## Understand The Problem

- A route code is text even though it looks like a number.
- Unknown is not the same as free: `NaN` against `0.00`.

> **Note:** one `-` is enough to make pandas read the whole fare column as text.

## Coming Up With The Solution

### Example 1: a sheet with one gap

Take `008,2,5.00` and `009,4,?`. Reading with `dtype={"route": str}` keeps `008`. The fare column is text, `"5.00"` and `"?"`; `to_numeric` with coerce gives 5.0 and NaN. The amounts are 10.00 and NaN, and the total is 10.00.

**Why this example?** it shows both traps at once, the zeros and the text mark.

### Brute force

Split every line by commas yourself and test the fare against the four marks. It works, but you handle types and missing values by hand.

### Optimal

`read_csv` guesses a type for every column. Stop the guess for `route` with `dtype`. For `fare`, empty and `NA` are already missing, but `-` and `?` leave the column as text, so convert it with `pd.to_numeric(errors="coerce")`. Arithmetic with `NaN` gives `NaN`, and `sum` skips it.

## Writing The Solution

Read the input, call `collect`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: filling the gaps with 0, which hides that the fare was never known.

**Check the dtypes after reading, before you calculate.**
