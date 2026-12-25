## Problem

**How do you share a bill with many digits and round it correctly?**

```text
Input       Output
3           30.00 7.50 0.00
10.00 3 4   0.05 0.02 0.01
0.05 1 2    0.15 0.08 -0.01
0.15 1 2
```

The first bill of 30.00 splits into 7.50 each. In the next two the exact share ends in a half paisa, and it moves to the even neighbour, once down and once up. So the left over is once positive and once negative.

## Understand The Problem

- The total is exact, with no lost digits.
- Ties go to the even last digit.
- The left over can be negative.

> **Note:** `divide` without a scale throws when the result never ends.

## Coming Up With The Solution

### Example 1: a tie

Take 0.45 rupees shared by 2. The exact share is 0.225. It is exactly between 0.22 and 0.23, and 0.22 ends in an even digit, so the share is 0.22. The left over is 0.45 minus 0.44, which is 0.01.

**Why this example?** it shows where half up and half even disagree.

### Brute force

Store digits in arrays and write your own multiplication and division, then look at the remainder to round. It is long and error prone.

### Optimal

Build the price as a `BigDecimal` from its text, and the quantity as a `BigInteger`. Their product is exact. Call `divide` with scale 2 and `RoundingMode.HALF_EVEN`, then subtract `share * people` from the total. `toPlainString` avoids exponent form.

## Writing The Solution

Read the input, call `bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * digits^2) and the extra space is O(digits).

Common mistake: using `double`, or `HALF_UP` because school rounding feels natural.

**Money means BigDecimal from strings and a stated rounding mode.**
