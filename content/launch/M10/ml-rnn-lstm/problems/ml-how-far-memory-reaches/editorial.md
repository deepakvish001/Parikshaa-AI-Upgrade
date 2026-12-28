## Problem

**For every lag, find the size of the slopes from the last state back to that earlier state, and the first lag where it is under the floor.**

```text
Input       Output
1           -1
2 1 1 0.2   1.000000e+00 5.000000e-01 2.500000e-01
0.0
0.0
0.0
1.0
0.5
0.0
```

With all states at 0, each step back halves the size, and 0.25 is still not below 0.2.

## Understand The Problem

- One step has the slopes $(1 - h_{t,i}^2) \cdot U_{ji}$: row `i` is the new place, column `j` the old one.
- The tanh slope uses the state the step makes.
- The smallest lag below the floor counts, even if a later size is larger.

> **Note:** Training sends its messages along the same product. Tiny sizes mean that early words teach nothing; huge ones make training jump.

## Coming Up With The Solution

### Example 1: a state of one number

Let `U` = 2 and let the last two states be 0.9 and 0.5, the 0.5 being the last. The last step has slope (1 - 0.25) times 2 = 1.5. The step before has (1 - 0.81) times 2 = 0.38. So the sizes are 1, 1.5 and 0.57: up first, then down.

**Why this example?** It shows that a large `U` does not always mean growth, because a state near 1 has almost no slope.

### Brute force

For each lag, carry every direction forward to the last word again. With 3000 words that is millions of matrix steps.

### Optimal

Keep all states from one forward pass. Start with the identity and go back from the last step. Each lag multiplies the matrix on the right by one more step: columns times the tanh slopes, then `U` transposed. One product a lag is enough.

## Writing The Solution

Read the input, call `memory_reach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T k^3) and the extra space is O(T k).

Common mistake: Adding the earlier step on the left side. For numbers it does not matter, for matrices it does.

**Build the product from the end, and every lag is one step more.**
