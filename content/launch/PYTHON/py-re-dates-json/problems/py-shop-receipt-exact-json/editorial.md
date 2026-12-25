## Problem

**How do you turn a JSON order into an exact JSON receipt?**

```text
Input                                                                                          Output
1                                                                                              {"count":3,"lines":{"barfi":"40.00","peda":"25.00"},"sub":"65.00","tax":"3.25","total":"68.25"}
{"tax":5,"items":[{"name":"peda","price":12.5,"qty":2},{"name":"barfi","price":40,"qty":1}]}
```

Two lines give 25.00 and 40.00, the tax on 65.00 is 3.25 and the total is 68.25, with the keys in sorted order.

## Understand The Problem

- Money is rounded line by line, before adding.
- Halves go up, which is not the default of `Decimal`.

> **Note:** `json.dumps` cannot write a `Decimal`, so turn each one into a string.

## Coming Up With The Solution

### Example 1: two halves of a paisa

Take one item with price 0.335 and quantity 1, and tax 0. The exact amount is 0.335. Half up gives 0.34. The default rule looks for an even digit and also gives 0.34 here, but for 0.345 it gives 0.34 while the shop wants 0.35.

**Why this example?** one half can look right by luck, so test both an odd and an even digit.

### Brute force

Keep every price as a whole number of thousandths, round with integer division and write the braces yourself. It is exact, but long and easy to mistype.

### Optimal

Load the line with `parse_float=Decimal`, so no float is ever made. Multiply, `quantize` with `ROUND_HALF_UP`, and add per name. Do the tax the same way. Build a dictionary with string money values and dump it with `sort_keys=True` and `separators`, which sorts the inner dictionary too.

## Writing The Solution

Read the input, call `receipt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `float` and `round`: 2.675 is stored a little below the half and goes down.

**Money needs Decimal from the first moment it is read.**
