## Problem

**Find the narrowest type that holds tonight's cells and everything that the column can hold today.**

```text
Input
3
{"column": {"kind": "whole", "digits": 3}, "values": ["1250", "-7", null]}
{"column": {"kind": "whole", "digits": 2}, "values": ["12", "free", "14"]}
{"column": {"kind": "decimal", "digits": 6, "places": 2}, "values": ["12.5", "-3.25"]}

Output
{"digits": 4, "kind": "whole"}
{"kind": "text", "length": 4}
{"digits": 6, "kind": "decimal", "places": 2}
```

The size column gets one digit more, the column with `free` becomes text, and the third stays as it is. Text of 4 is enough for `free` and also for `-99`, the longest number of 2 digits.

## Understand The Problem

- `digits` is a sum of two different needs, and they grow apart.
- A column of numbers may hold `-` too, so its text is longer than its digits.
- `0417` looks like a number to a program and like a tray code to the people.

> **Note:** Going to text is always safe for the values, but sums and sorting stop working. So tell the customer first: perhaps `free` belongs in a column of its own.

## Coming Up With The Solution

### Example 1: a chain workshop's length column

The column is decimal with 5 digits and 1 place, so 4 before the point. Tonight `7.25` and `450` come. Before the point 4 stays the most, after it 2 is needed. The new type has 6 digits and 2 places. A chain of `1200.5` still fits.

**Why this example?** The largest cell of tonight has only 3 digits, yet the old room of 4 must stay.

### Brute force

Grow the column by one place whenever some cell does not fit, until all fit. It ends at the same type, but every step looks at all the cells again.

### Optimal

Ask once whether all cells are numbers, or all dates. For numbers begin with the column's places before and after the point, and let each cell raise them. For everything else begin with the longest text the column can hold now, and take the longest cell. In both cases the start is the old type, so nothing can shrink.

## Writing The Solution

Read the input, call `widen`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(v) per case and the extra space is O(v).

Common mistake: Taking the largest `digits` and the largest `places`. A column of 6 and 2 becomes 6 and 4, and only 2 places are left before the point.

**Start from what the column holds today, and widen each side by itself.**
