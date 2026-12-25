## Problem

**How can every row be added to the right house while broken rows are only reported?**

```text
Input       Output
4           red 12
red=10      blue -5
blue = -5   bad 3
green=ten
red=2
```

Rows 1, 2 and 4 are good, so `red` totals 12 and `blue` -5. Row 3 fails in `int`, so its number is listed and `green` is not created.

## Understand The Problem

- Spaces around the house and the points do not matter, but `Red` and `red` are two houses.
- Row numbers count the empty rows too.

> **Note:** a bad row must leave no trace in the totals.

## Coming Up With The Solution

### Example 1: a broken row first

Take the rows `sun=x` and `sun=3`. The first splits into `sun` and `x`, and `int` raises, so row 1 is noted. The second works, so `sun` is created only now with 3.

**Why this example?** it shows that the dictionary is changed only after a row is proven good.

### Brute force

Find the `=` yourself, check the number with a pattern, then add. It works, but it is longer and you must describe every text `int` accepts.

### Optimal

Skip empty rows. Inside `try`, unpack `row.split("=", 1)` into two names, which fails with `ValueError` when there is no `=`. Strip the house and convert the points with `int`, which raises the same error. Raise it yourself for an empty house. In `except` note the row number; in `else` add to the dictionary with `get`.

## Writing The Solution

Read the input, call `add_points`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total characters) and the extra space is O(total characters).

Common mistake: writing into the dictionary before the conversion, which leaves a house with 0 from a bad row.

**Parse first, and change your data only in `else`.**
