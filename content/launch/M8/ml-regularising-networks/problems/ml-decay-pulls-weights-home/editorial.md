## Problem

**Do one momentum step for every array and pull only the matrices towards 0.**

```text
Input                   Output
1                       5.70000000 -3.24000000
2 0.500 0.500 0.200 2   7.50000000 -4.00000000
2 1 2
10.00 -4.00
2.00 0.00
1 2
10.00 -4.00
2.00 0.00
```

The two arrays hold the same numbers, but the first is a matrix. After two steps it is at 5.7 and the bias is at 7.5; the gap is the pull.

## Understand The Problem

- The number of dimensions decides, not the number of entries.
- The pull uses the weight from before the step.
- The velocity holds gradients only.

> **Note:** A bias only shifts an output and a scale only stretches it. Pulling them to 0 harms the fit and hardly makes the model simpler.

## Coming Up With The Solution

### Example 1: one weight that gets no gradient

Weight 8, gradient 0, `lr` 0.5, `decay` 0.5. Each step takes a quarter away: 8, 6, 4.5. After k steps it is 8 times 0.75 to the power k. A bias would still be 8.

**Why this example?** Without a gradient the pull is seen alone: a steady shrinking by one factor.

### Brute force

Repeat both formulas for each single number. It is right, but Python loops over millions of weights are slow.

### Optimal

Walk over the three lists together. Work out the new velocity. Use the decay if `ndim` is 2 and 0 if not. Take `lr` times velocity and `lr` times decay times the old weight away in one line, which gives a new array.

## Writing The Solution

Read the input, call `pull_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(numbers) and the extra space is O(numbers).

Common mistake: Adding the pull to the gradient. The first step looks right, but the velocity remembers the pull and repeats it in later steps.

**The gradient goes through the velocity, the pull goes straight to the weight.**
