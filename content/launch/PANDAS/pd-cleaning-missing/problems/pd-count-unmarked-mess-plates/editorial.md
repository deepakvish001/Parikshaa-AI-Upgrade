## Problem

**How many numbers in a Series are missing?**

```text
Input       Output
2           3
5           1
2 - 1 - -
2
- 3
```

The first register reads `2 - 1 - -`: three of its five places hold a dash, so the answer is 3. The second register has one dash.

## Understand The Problem

- A dash in the input becomes `NaN` in the Series.
- `0` is a real value: somebody wrote it down.
- A register can be empty, and then the answer is 0.

> **Note:** missing and zero are two different things, and a mess bill would treat them differently.

## Coming Up With The Solution

### Example 1: a register with a zero and a blank

Take the entries `0`, `-`, `4`. The Series holds `0.0`, `NaN`, `4.0`. Asking `isna` of each value gives False, True, False. Adding these, with True as 1 and False as 0, gives 1. The zero was not counted, and the blank was.

**Why this example?** it puts the two look-alike cases side by side, a written zero and nothing written at all.

### Brute force

Go through the raw entries one by one and add one for every dash. It is correct and takes one pass, but in real work the data is already a Series, and a Python loop over it is long to write and slow.

### Optimal

`plates.isna()` gives a new Series of True and False, True exactly where the value is missing. `sum` adds them up, and True counts as 1. Wrap it in `int` so a plain number is returned. You cannot use `==` here, because `NaN == NaN` is False, so a comparison finds nothing.

## Writing The Solution

Read the input, call `count_blank`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `count`, which counts the values that are present, or filling the blanks with 0 and then counting zeros.

**To find what is missing, ask `isna`; never compare with `==`.**
