## Problem

**How do you describe a table's size, column kinds and top rows?**

```text
Input                Output
1                    3 3
3 2                  text int float
name,marks,percent   Asha 45 90.00
Asha,45,90.0         Ravi 38 76.00
Ravi,38,76.0
Meena,41,82.5
```

There are three students and three headings, so the size is 3 3. The names are words, the marks are whole numbers and the percent column has points, and only two rows are printed.

## Understand The Problem

- `rows` does not count the heading line.
- The kind belongs to a whole column, not to one value.
- `k` may be larger than the table.

> **Note:** `80.0` is a decimal value even though nothing follows the point.

## Coming Up With The Solution

### Example 1: a tiny table of heights

Take the columns `roll` and `height` with the rows `4,140.0` and `9,142.0`, and `k = 3`. The size is 2 rows and 2 columns. `roll` holds whole numbers, so it is `int`. `height` was written with points, so pandas made it `float`. Asking for three rows of a two-row table gives both rows.

**Why this example?** it shows a decimal column that looks whole and a `k` that is too big.

### Brute force

Split the text yourself, try to turn every value of a column into an integer, then into a decimal number, and call it text if both fail. Printing the first `k` lines is easy. This is correct but long, and it repeats work that pandas has already done while reading.

### Optimal

The DataFrame stores its own description. `df.shape` is a pair of rows and columns. `df.dtypes` lists one type per column, and the letter `dtype.kind` is `i` for integers and `f` for decimals; every other column in these tables is text. `df.head(k)` returns the first `k` rows and simply stops at the end of a shorter table. Nothing needs a loop over the values.

## Writing The Solution

Read the input, call `first_look`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * c) and the extra space is O(n * c).

Common mistake: finding text columns by comparing the type with `object`. Since pandas 3, text columns have the `str` type, so the comparison never matches.

**Ask the DataFrame about itself before writing any counting code.**
