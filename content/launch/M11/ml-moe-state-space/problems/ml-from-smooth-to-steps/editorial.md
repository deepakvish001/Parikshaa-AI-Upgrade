## Problem

**Turn a smooth equation for the state into one step, with two different rules.**

```text
Input            Output
2                1.000000000 2.000000000
2 1 0.5 hold     0.367879441 1.896361676
0 -2             1.000000000 2.000000000
4                0.333333333 2.000000000
6
2 1 0.5 middle
0 -2
4
6
```

The rate 0 keeps the whole state and gains step x B = 2. The rate -2 keeps exp(-1) under hold and one third under middle.

## Understand The Problem

- $\bar{a}_i$ says how much of the old state is kept, $\bar{B}_{ij}$ how much of input j is added.
- A negative rate forgets, a rate 0 remembers for ever, a positive one grows.
- The rate belongs to a row of `B`, so its gain multiplies a row and not a column.

> **Note:** Hold is exact when the input really stays the same during a step. Middle is only close, but it needs no exp.

## Coming Up With The Solution

### Example 1: one state, one input

Rate -1, step 0.2, B = 5. Hold keeps exp(-0.2) = 0.818731 and gains 5 x (1 - 0.818731) / 1 = 0.906346. Middle keeps 0.9 / 1.1 = 0.818182 and gains 5 x 0.2 / 1.1 = 0.909091.

**Why this example?** The step is short, so the rules nearly agree. With longer steps they part.

### Brute force

Handle one state at a time and add up the series of the integral, $\Delta + a\Delta^2/2 + \dots$, until the terms vanish. It is right near 0 but takes about 40 small steps a number.

### Optimal

The integral of exp(a s) from 0 to the step is (exp(a step) - 1) / a. Compute the top with `expm1`, which keeps its digits near 0, and put the step itself where the rate is exactly 0. For middle, collect the new state: new x (1 - a step / 2) = old x (1 + a step / 2) + step x push. Divide both parts by the bracket. The gain, shaped (n, 1), then multiplies `B`.

## Writing The Solution

Read the input, call `to_steps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m) and the extra space is O(n m).

Common mistake: Testing only for a rate of exactly 0. At 1e-13 the plain formula does not crash, it quietly returns a wrong number.

**Never subtract 1 from something that is almost 1.**
