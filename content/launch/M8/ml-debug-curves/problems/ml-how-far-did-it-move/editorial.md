## Problem

**Repair the report so that it compares the size of a whole step with the size of the whole layer.**

```text
Input          Output
1              -0.56246937 1
1 2 -0.9 0.2
2
4 0
0 3
0.5 0
```

The two moves are log10(3 / 4) and log10(0.5 / 5). Their mean is -0.562469, and only the second lies outside the band.

## Understand The Problem

- The weights of a step are those before it.
- Steps of only zeros, and steps from all-zero weights, are left out of the mean and of the count.
- The band uses the log10, so -3 means a thousandth.

> **Note:** A common rule of thumb for healthy training is a move near -3. Far above it the layer jumps about, far below it hardly learns.

## Coming Up With The Solution

### Example 1: a large and a small weight

The weights are 3 and 0.01, and the step adds 0.04 and 0.03. The step has size 0.05, the layer size 3.00002, so the ratio is about 0.0167 and the move -1.78. Weight by weight the quotients are 0.0133 and 3. Their root mean square is about 2.12: a move of 0.33, from a layer that is almost still.

**Why this example?** One tiny weight changes the answer by more than a hundred times.

### Brute force

Walk through the steps with plain loops, sum the squares of the step and of the weights, then change the weights. The work is the same, only slower than on whole arrays.

### Optimal

A running sum less the step itself gives the weights before each step. Take the size of each row of steps and of each row of weights, and divide these two columns. The program as found divided first and measured the quotients later, which is not the same thing.

## Writing The Solution

Read the input, call `move_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · s) and the extra space is O(n · s).

Common mistake: Adding a larger safety number under the division. The alarm gets quieter, but it still measures something else.

**Take the ratio of the sizes, not the size of the ratios.**
