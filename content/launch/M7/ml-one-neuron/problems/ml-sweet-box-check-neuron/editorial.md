## Problem

**Train one neuron on marked boxes and tell for new boxes whether they are good, at least 90 percent right.**

```text
Input        Output
1            0 1
6 1 2
480.0000 0
485.0000 0
490.0000 0
510.0000 1
515.0000 1
520.0000 1
470.0000
530.0000
```

The marks change between 490 and 510 grams, so the border lies near 500. The new boxes lie far away on both sides.

## Understand The Problem

- The marks have mistakes, so do not try to fit every tested box.
- New boxes may have other averages than the tested ones.
- A column with one constant number helps nobody but must not break the program.

> **Note:** Why 90? On tests with the usual mix, always giving the commoner mark gets 71 to 80 percent right and training on the raw columns 42 to 76. A scaled neuron gets 99 or more.

## Coming Up With The Solution

### Example 1: grams and sugar

One column has mean 12000 and spread 900, another mean 0.3 and spread 0.05. The box (12900, 0.2) becomes (1, -2). Both numbers now have a similar size, so one learning rate fits both weights.

**Why this example?** It shows that after scaling a small column speaks as loudly as a large one.

### Brute force

The same training with loops over rows and columns. For 10,000 boxes and hundreds of steps that is tens of millions of slow Python steps.

### Optimal

Take the mean and the spread of every column from the tested boxes and scale both tables with them. Start with zero weights and repeat: p from the sigmoid, the error p minus y, then one step for the weights and the bias. A few hundred steps on whole arrays take a fraction of a second.

## Writing The Solution

Read the input, call `check_boxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps * n * d) and the extra space is O(n * d).

Common mistake: Scaling the new boxes with their own mean. If most new boxes are bad, that moves them to the middle and half of them look good.

**What you learn from the training rows includes their mean and spread; carry it to the new rows unchanged.**
