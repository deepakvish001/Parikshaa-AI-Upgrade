## Problem

**Send numbers through a line of functions and find how fast the last result changes with the first number.**

```text
Input          Output
1              9.000000000 9.000000000
3 2            12.000000000 -12.000000000
scale 2.000
add 1.000
power 2
1.000 -2.000
```

For x = 1 the square receives 3, not 1. Its slope is 6 there, and with the 2 of the first machine the total is 12.

## Understand The Problem

- `steps` is in the order the number meets the machines.
- `add` moves every number equally, so it leaves the slope alone.
- Each entry of `x` is a separate run; there is no mixing.

> **Note:** Training a neural network rests on this one rule, used for millions of machines.

## Coming Up With The Solution

### Example 1: a short line

Machines `power 2`, `scale 5`, `log` and x = 3. The values are 9, 45, 3.807. The own slopes are 2·3 = 6, then 5, then 1/45. The product is 30/45 = 0.6667.

**Why this example?** It has three different kinds of slope, and each uses the number that enters that machine.

### Brute force

Nudge x a little, run the line twice and divide the change. Rounding spoils this, so our check uses an imaginary nudge, one number at a time.

### Optimal

Keep the value and the slope so far, starting at `x` and 1. For every machine multiply the slope by the machine's slope at the entering value, then move the value on. All `m` numbers go together as an array, so the work is `k` array steps.

## Writing The Solution

Read the input, call `line_value_slope`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k m) and the extra space is O(m).

Common mistake: Taking a machine's slope at the first `x`. Only the first machine ever sees that number. And `power 0` gives a constant: its slope is 0, also at 0.

**Slopes multiply along the line, each at its own entering number.**
