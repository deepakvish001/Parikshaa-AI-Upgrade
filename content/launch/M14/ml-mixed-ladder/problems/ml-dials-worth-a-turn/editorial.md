## Problem

**Give the mark of the fitted weights on new rows and how fast this mark changes with each dial, when the fit follows the dial.**

```text
Input   Output
2       1.000000 1.000000
2 1 1   16.000000 8.000000
0
1 2
-1 -2
1 2
2 1 1
0
3 12
1 8
0 4
```

The weight 1 guesses 1 where the truth is 2. A higher dial makes the weight smaller and the error larger, so the slope is positive.

## Understand The Problem

- The mark does not hold the dials at all; they act only through the weights.
- One dial pushes one weight, but all weights and the base move.
- The dial is an exponent, so its charge comes back as a factor.

> **Note:** Trying a small turn and fitting again gives only a rough slope, and needs a fit for every dial.

## Coming Up With The Solution

### Example 1: one column, one dial

Mean of x² is 3, mean of x·y is 8, no base needed, dial 0. Then w = 8 / (3 + 1) = 2. The new row x = 1, y = 5 has error -3 and mark 9. The mark's slope in w is 2 · (-3) · 1 = -6; divided by 4 it is -1.5. The dial's slope is -(1 · 2 · (-1.5)) = 3.

**Why this example?** Every part of the formula is there once: the pull, the one division, the charge and the weight.

### Brute force

Fit again for each dial. With 800 columns that is 800 systems with 801 unknowns.

### Optimal

At the best weights the slope of the first formula is zero. Turning dial j keeps it zero, so H times the movement equals minus the charge times weight j, in place j. The mark's change is its slope in the weights times this movement. H is symmetric, so solve H u = that slope once. Then dial j has slope -(charge j · weight j · u j). H is the mean of the products of columns plus the charges, with a zero for the base.

## Writing The Solution

Read the input, call `dial_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d^2 + d^3) and the extra space is O(d^2).

Common mistake: Thinking that only the dial's own weight moves. The others take over part of its work, and this can even change the sign.

**When many causes meet in one number, walk back from the number.**
