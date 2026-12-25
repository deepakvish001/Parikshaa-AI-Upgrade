## Problem

**Where must the casts go so that a large product and a fraction come out right?**

```text
Input         Output
2             166500 18.50 B
200 37 4500   800 100.00 K
8 8 100
```

On day one `37 * 4500` is `166500` paise and `3700 / 200` is `18.5`; dropping the fraction and dividing by 10 gives 1, so `B`. On day two the percent is 100, the eleventh letter, `K`.

## Understand The Problem

- The product can be far above the limit of an `int`.
- The percent keeps its fraction for printing, but not for the grade.

> **Note:** the grade drops the fraction, it does not round.

## Coming Up With The Solution

### Example 1: a day just under a boundary

Take `made = 1000` and `wasted = 99`. The percent is `9.9`, printed as `9.90`. `(int)9.9` is `9`, and `9 / 10` is `0`, so the grade is `A`. Rounding first would give `10` and the wrong letter `B`.

**Why this example?** a cast to `int` cuts the fraction off.

### Brute force

Add the price in a `long long` once per wasted plate, and count tens by subtracting. It is right but takes up to a billion steps for one day.

### Optimal

C decides the type of an operation from its operands, not from where the result goes. Make one operand wide before `*`, one operand `double` before `/`, and cast to `int` when you want the fraction gone. The letter is then `'A'` plus a small number, cast back to `char`.

## Writing The Solution

Read the input, call `waste_percent`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `100 * wasted / made` and returning it as a `double`; the fraction is already gone and the product can overflow.

**Cast the operand before the operation, not the result after it.**
