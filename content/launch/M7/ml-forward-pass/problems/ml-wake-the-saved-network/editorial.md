## Problem

**Cut one flat list back into layers and run a batch of rows through them.**

```text
Input                       Output
1                           3.000000
2 3                         7.000000
2 3 1                       2.000000
relu linear
1 0
1 2 0 -1 3 1 0 1 -4 1 1 2
1 1
2 0
0 -1
```

The first six numbers are the weights of three units, the next three are their biases, and the last three belong to the output unit, which has no bias.

## Understand The Problem

- `sizes` tells how many numbers each layer takes.
- `has_bias` can differ from layer to layer.
- The last layer has an activation too.

> **Note:** Real model files also hold only numbers and a small description. A wrong layout often gives no error, only a network that behaves badly.

## Coming Up With The Solution

### Example 1: one layer with 2 inputs and 2 units

The list is 5, 1, 0, 2, no bias, linear. Unit 0 has weights (5, 1) and unit 1 has (0, 2). The row (1, 10) gives 5 + 10 = 15 and 0 + 20 = 20. Poured in the other way, the units would have (5, 0) and (1, 2), giving 5 and 21.

**Why this example?** The layer is square, so both layouts run and only the numbers tell them apart.

### Brute force

Plain loops over rows, units and inputs are right, but they do one multiplication at a time in Python.

### Optimal

Keep a position in the list. For each layer cut `inputs * units` numbers into a table with one row per unit, turn it over to get `W`, and move on. If the flag is 1, cut one bias per unit and move on again. Then one matrix product runs the whole batch.

## Writing The Solution

Read the input, call `run_saved`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n P), where P is the length of flat and the extra space is O(n s), where s is the largest size.

Common mistake: Moving the position past biases that are not there. Every later layer then reads shifted numbers.

**The list knows nothing of layers; the position and the sizes carry all the meaning.**
