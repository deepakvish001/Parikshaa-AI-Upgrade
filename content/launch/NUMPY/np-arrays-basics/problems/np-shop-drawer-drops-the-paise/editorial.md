## Problem

**How do you turn a `float64` array of amounts into whole rupees, dropping the paise, and add them up?**

```text
Input              Output
1                  12 5 -3
3                  14
12.00 5.25 -3.00
```

Only `5.25` has paise. It becomes 5, and 12 + 5 - 3 gives 14.

## Understand The Problem

- Every entry loses its paise before any adding happens.
- "Drop the paise" moves a number toward zero, for plus and for minus entries.

> **Note:** the total is made from the cut values, not from the real amounts.

## Coming Up With The Solution

### Example 1: paise that add up

Take `2.75`, `2.75` and `-1.25`. The cast makes `2`, `2` and `-1`, so the total is 3. Adding the real amounts first gives 4.25, and cutting that gives 4, which is not what the account book holds.

**Why this example?** it shows that the order of casting and adding changes the answer.

### Brute force

Loop over the amounts, cut each one with `math.trunc`, and keep a running total. It is O(n) and fine at these sizes, but it moves one Python number at a time.

### Optimal

An array has one dtype. `astype` builds a new array of the dtype you ask for and leaves the old one as it was. Going from `float64` to `int64`, the part after the point is simply cut off, so the value moves toward zero. That is exactly the rule of the account book. Then call `sum` on the new array, and turn the result into a Python integer with `int`.

## Writing The Solution

Read the input, call `drop_paise`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `np.floor` or `np.rint`. `floor` turns -7.75 into -8, and `rint` turns 7.75 into 8.

**A cast to an integer cuts toward zero; cast first if each item must be cut on its own.**
