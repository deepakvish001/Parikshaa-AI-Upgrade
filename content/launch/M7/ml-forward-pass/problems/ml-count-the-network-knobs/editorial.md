## Problem

**Count the parameters of every layer, their total, the bytes they fill, and the multiply-adds of one batch.**

```text
Input     Output
2         16 8
2 32 10   24 96 200
3 4 2     3 3
1 0       6 3 5
2 4 1
2 1 3
1 0
```

The first network has 16 + 8 = 24 parameters. With 32 bits each they fill 24 · 4 = 96 bytes, and 10 rows cost 10 · 20 = 200 multiply-adds.

## Understand The Problem

- The weights are a table with one row per input and one column per neuron.
- The bias, if there is one, has one number per neuron.
- The number of rows changes the work, never the parameters.

> **Note:** The same small sum tells you whether a model fits on your phone. Halving the bits halves the bytes and leaves the parameters as they were.

## Coming Up With The Solution

### Example 1: a layer pair with half bytes

Sizes 5, 1, 1 without a bias and 4 bits. The layers have 5 and 1 parameters, 6 in total: 24 bits or 3 bytes. Rounding each layer first would give 3 + 1 = 4 bytes.

**Why this example?** Both layers have an odd count, so a rounding for each layer shows up at once.

### Brute force

Count every weight and every bias one by one, for every row. A layer from a million to a million has 10^12 weights, so this would never end.

### Optimal

A table with `a` rows and `c` columns has `a * c` numbers; add `c` for a bias. Sum the layers, multiply the total by `bits`, and round up once by adding 7 before dividing by 8. For one row each weight is used once, so a batch costs `n` times all weights.

## Writing The Solution

Read the input, call `count_knobs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(L).

Common mistake: Letting a NumPy integer do the last product. It can pass 2^63 and wraps to a wrong number without stopping. Plain Python integers grow as needed.

**Parameters come from the sizes alone; work also depends on the rows.**
