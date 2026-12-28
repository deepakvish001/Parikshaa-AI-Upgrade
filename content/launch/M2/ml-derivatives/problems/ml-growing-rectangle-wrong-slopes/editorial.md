## Problem

**Repair a program so that it gives the right slope of a product and of a quotient.**

```text
Input   Output
1       11.000000000 15.000000000 20.000000000
3       0.312500000 -3.750000000 0.000000000
3 5 4
2 0 1
4 2 0
1 3 5
```

At the first moment the area's slope is 8 from the growing length plus 3 from the growing width, 11 in all. The program multiplied the two slopes and gave 2.

## Understand The Problem

- `u` and `v` are sizes; `du` and `dv` are how fast the sizes change.
- A width of 0 gives no shape number, so its slope is written as `0.0`.
- The slopes of whole number inputs can have decimals.

> **Note:** Three symptoms, three separate faults. Repair one, run again, then go to the next.

## Coming Up With The Solution

### Example 1: a sheet of paper

Take u = 6, du = 1, v = 2, dv = 3. The area's slope is 1·2 + 6·3 = 20. The shape number's slope is (1·2 − 6·3)/4 = −4: the sheet gets less long for its width.

**Why this example?** Both slopes use the same two products, 2 and 18, once added and once subtracted.

### Brute force

Write each side as value plus slope times a tiny step, multiply out by hand and read the number in front of the step. It is safe and slow, one moment at a time.

### Optimal

In a tiny step h the area grows by a strip of `du·h·v`, a strip of `u·dv·h` and a corner with `h²`. Divide by h and the corner goes to 0. The quotient works the same way, with a minus sign and `v²` below. Do this on whole arrays, only where `v` is not 0, and store it in float arrays.

## Writing The Solution

Read the input, call `area_and_shape_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: `np.zeros_like(u)` copies the type of `u`. With whole numbers it silently cuts 0.3125 down to 0.

**The slope of a product is never the product of the slopes.**
