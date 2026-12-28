## Problem

**Guess the slope of a cubic curve with steps of different sizes and tell how far each guess is from the exact slope.**

```text
Input               Output
2                   7.000000 6.500000 6.100000
0 1 0 0 3.0 3       1.000000 0.500000 0.100000
1.000 0.500 0.100   4.000000
1 0 0 0 0.0 1       4.000000
2.000
```

For x squared at 3, the steps 1, 0.5 and 0.1 give 7, 6.5 and 6.1. The exact slope is 6, so the gaps are 1, 0.5 and 0.1.

## Understand The Problem

- The step always goes ahead, to `x + h`.
- The exact slope is one number for the whole case; the step does not change it.
- The gap keeps its sign: guess minus exact.

> **Note:** In the first sample the gap is equal to the step. For $x^2$ this is always so: the guess is $2x + h$ and the exact slope is $2x$.

## Coming Up With The Solution

### Example 1: a curve that bends down

Take $f(x) = -2x^2 + 5x$ at x = 1. The exact slope is -4 + 5 = 1. With h = 1 the heights are 3 and 2, so the guess is -1 and the gap is -2. With h = 0.5 the height at 1.5 is 3, so the guess is 0 and the gap is -1. Half the step gave half the gap.

**Why this example?** It shows a gap below 0, and that a shorter step gives a better guess.

### Brute force

For every step work out the two heights and the exact slope again. That is a few multiplications a step, so even 20,000 steps are quick.

### Optimal

Only `x + h` changes from step to step. NumPy lets you put the whole array `x + steps` into the curve and get all the heights at once. Subtract the one height at `x`, divide by `steps`, and you have every guess. Work out the exact slope once and subtract it from the whole row.

## Writing The Solution

Read the input, call `step_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: Writing the exact slope minus the guess, or dropping the sign. The sign tells on which side the guess misses.

**One step ahead gives a good guess when the step is short, and the gap shrinks along with the step.**
