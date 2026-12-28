## Problem

**For every raw amount find how far the last result moves for one unit of a tiny change.**

```text
Input             Output
2                 8.000000 4.000000 2.000000
2 2               0.462117 0.786448 0.000000 0.000000
2.00 3.00
mul 0 1
add 2 0
3 2
0.50 -1.00 4.00
max 0 1
tanh 3 3
```

The first amount reaches the end by two ways, through the product and directly, so its pull is 3 + 1 = 4.

## Understand The Problem

- Results `0` to `n - 1` are the raw amounts; steps are numbered after them.
- A result may be used twice, even by one step.
- An amount that never reaches the end has pull 0.

> **Note:** This is how the slopes of a large network with one loss are found: millions of inputs, one last number.

## Coming Up With The Solution

### Example 1: three small steps

Take x = 2. Step 1 is x + x = 4, step 2 is that times x = 8. Going back, step 2 has pull 1. It gives step 1 the value of x, 2, and gives x the value of step 1, 4. Step 1 has pull 2 and gives x 2 and again 2. In all x has 4 + 2 + 2 = 8.

**Why this example?** The same amount is used three times, and every use counts.

### Brute force

Walk the whole recipe once for every raw amount. With 20,000 amounts and 40,000 steps that is 800 million steps.

### Optimal

Ask from the end. The last result has pull 1. When we reach a step going backwards, everything that used it has already been visited, so its pull is complete. An `add` hands it on unchanged, a `mul` times the other value, a `max` only to the winner, a `tanh` times one minus its result squared. One walk gives all pulls.

## Writing The Solution

Read the input, call `pinch_effect`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: Setting the pull in place of adding to it. A result that is used twice then keeps only one of its ways.

**With many inputs and one output, start from the output.**
