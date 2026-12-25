## Problem

**Replace the bits `i` to `j` of the old pass with the bits of the plan.**

```text
Input       Output
2           106
96 5 1 3    169
137 5 3 5
```

In the first case the field is empty, so the plan is simply added at day 1. In the second case day 3 was already marked and stays so, and day 5 is added.

## Understand The Problem

- Bit `d` of a number stands for day `d`.
- The field has `j - i + 1` days.
- Bit `0` of the plan goes to day `i`.

> **Note:** The plan always fits into the field, so it never spills over day `j`.

## Coming Up With The Solution

### Example 1: a marked day that must go

Take `old = 29`, which marks days 0, 2, 3 and 4. The plan `1` is for days 2 to 4, so only day 2 should stay marked there. The mask for days 2 to 4 is 28. Clearing gives 1. The plan moved to day 2 is 4. The result is 5.

**Why this example?** Days 3 and 4 were marked and the plan says no. A plain OR would keep them.

### Brute force

Keep the 31 days as a list of 0s and 1s, copy the plan into places `i` to `j`, and build the number again. It is correct and fast enough, but it is many lines for what three bit operations do.

### Optimal

Make `j - i + 1` ones by taking 1 shifted by that width, minus 1, and shift them left by `i`. This mask covers exactly the field. `old AND NOT mask` empties the field and keeps the rest. Then OR the plan shifted by `i`. The width can be 31, so do the shift in a 64-bit type.

## Writing The Solution

Read the input, call `putDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-meal-pass-days-overwri-run]]

The time complexity is O(1) a case and the extra space is O(1).

Common mistake: using OR without clearing first. Old ones of the field then survive.

**To overwrite a field of bits, clear it first and then OR the new value in.**
