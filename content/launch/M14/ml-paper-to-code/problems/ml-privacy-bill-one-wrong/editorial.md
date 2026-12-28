## Problem

**Take one noisy training step, compute the privacy bill of every run in a table, and find the row that does not follow from its own settings.**

```text
Input                     Output
1                         0.76250000 -1.08750000
2 2 4 1.0 2.0 0.5         0.97970523 1.99941046 1.25857474
1.0 -1.0                  2 2.64497176
0.5 -0.25
3.0 4.0
0.3 0.4
3 0.0000100
1000 1000 5.00 1 0.98
1000 1000 5.00 4 3.92
60000 600 4.00 100 1.26
```

The first two rows are runs with full lots, one step and four steps long. Somebody multiplied the 0.98 of one step by 4 and printed 3.92. Costs add at a fixed order only, and the best order for four steps is a smaller one: the right bill is 2.00.

## Understand The Problem

- The lot size in the step is the expected one, never the count of records that came.
- The table gives epochs; the bill needs steps.
- The noise multiplier is a multiple of the cutting length.

> **Note:** More noise or a smaller chance to be in the lot lowers the bill. The bill does not depend on C, because the noise grows with it.

## Coming Up With The Solution

### Example 1: a run with full lots

Take q = 1, σ = 2, 4 steps, δ = 0.001. Then ρ is α/8, so 4 steps cost α/2, and log(1/δ) is 6.908. Order 4 gives 2 + 2.303 = 4.303, order 5 gives 2.5 + 1.727 = 4.227, order 6 gives 3 + 1.382 = 4.382. The bill is 4.227. For one step alone order 8 would be best: 1 + 0.987 = 1.987.

**Why this example?** It shows the best order moving from 8 to 5 when the run gets longer.

### Brute force

Write each bill as nested loops over orders and terms with whole binomial numbers. The numbers are right; searching the noise multiplier repeats all of it dozens of times for every table.

### Optimal

Keep everything in logarithms. For each order and k add the logarithm of the binomial number, of the two powers and the exponent; take out the largest, so no exponential overflows; one table serves all orders at once. Multiply by T, add the price of δ, then take the smallest. The wrong row is the one with the largest gap to its printed value. As ε falls when σ grows, halving the interval from 0.3 to 60 about 60 times gives the noise multiplier.

## Writing The Solution

Read the input, call `audit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m p + rows · 64^2 · 60) and the extra space is O(m p + 64^2).

Common mistake: Turning one step into an ε first and multiplying it by T. Then the price of δ, or the wrong order, is paid at every step.

**Add at a fixed order, choose the order last.**
