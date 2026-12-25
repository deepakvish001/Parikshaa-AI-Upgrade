## Problem

**How do you print a cut name and a rounded time in fixed columns?**

```text
Input       Output
2 4         [Ravi    ][  12.50]
Ravi 12.5   [Sana    ][   9.25]
Sana 9.25
```

`cut` is 4 and both names have 4 letters, so both are whole and get 4 spaces. `12.5` becomes `12.50`, which has 5 characters, so 2 spaces come before it.

## Understand The Problem

- `cut` is read once and used for every runner.
- The width 8 and the precision `cut` are two different numbers: one pads, the other cuts.

> **Note:** a name shorter than `cut` is printed whole, with no extra work.

## Coming Up With The Solution

### Example 1: a name that is cut and a time that rounds

Take `Simran`, `cut` 2 and time 7.999. The precision keeps only `Si`, and the width 8 adds six spaces after it. The time rounds to 2 digits: 7.999 is closer to 8.00 than to 7.99, so it shows `8.00`. Three spaces before it make 7 characters. The line is `[Si      ][   8.00]`.

**Why this example?** cutting, padding and rounding all happen, and the rounding changes the digit before the point.

### Brute force

You could copy the first letters into another array, add the end mark, and print spaces with loops. Rounding by hand is easy to get wrong.

### Optimal

In a format, width comes first and precision follows a point. For `%f`, precision is the number of digits after the point, and `printf` rounds for you. For `%s`, precision is the largest number of characters taken from the string. It changes each run here, so write `.*` and pass `cut` just before `name`. The flag `-` pushes the name left.

## Writing The Solution

Read the input, call `print_runner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing `%-8s`. Width never cuts anything, so a long name pushes the whole line out of shape.

**Width makes a column wider; precision limits what goes into it.**
