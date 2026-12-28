## Problem

**Turn every typed text into the number it means, or say that it is missing.**

```text
Input        Output
1            1250.5000 300.0000 -45.0000 12000.0000 missing
5
|1,250.50|
|Rs 300|
|(45)|
|12k|
|N/A|
```

Four texts lose their comma, rupee word, brackets or unit and become numbers; `N/A` is on the missing list.

## Understand The Problem

- The six steps run in the given order, each at most once.
- Brackets change the sign; they do not simply make the number negative.
- A text that fails the last check is missing, not 0.

> **Note:** A wrong 0 is worse than a missing value. It drags every later mean down, and nobody can see it.

## Coming Up With The Solution

### Example 1: a refund note

Take ` (Rs. 1,2.5k) `. Trim, then remove the brackets: `Rs. 1,2.5k`, sign -1. Remove the rupee word: `1,2.5k`. Remove the unit: `1,2.5`, multiplier 1000. Remove the comma: `12.5`. It is a plain number, so the value is -12500.

**Why this example?** It passes through every step, and each step changes something.

### Brute force

Read the last piece character by character, counting digits before and after the point. This is right and just as quick, only longer.

### Optimal

Write one helper for one text. Make the letters small and trim, then walk down the steps. Test `rs.` before `rs` and `lakh` before `k`. Keep the sign and the multiplier beside the text. At the end a full match against "optional minus, digits, optional point with digits" decides. Then `float` is safe, and a list of results becomes the array. The work grows with the total number of characters.

## Writing The Solution

Read the input, call `clean_amounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(n).

Common mistake: Using `float` as the judge. It takes `1e5`, `1_000`, `nan` and `.5`, so bad texts turn into amounts without a warning.

**Say exactly what you accept, and let the rest be missing.**
