## Problem

**Find the Jacobian of a chain of layers and the cost of multiplying it from each end.**

```text
Input     Output
2         6 6
2         0.000000 2.000000
3 2       0 0
1 2 0.5   -3.000000
1 0       1.000000
0 1
2 2
1 3
2
1 1 -1
1
2 1
-1 2
3
0.5
```

The first layer's rows scaled by 1, 2 and 0.5 meet the second layer's row scaled by 2; one product of a 1 by 3 with a 3 by 2 table costs 6.

## Understand The Problem

- A slope belongs to an output, so it scales a whole row of the weight table.
- The first layer stands at the right end of the product.
- With one layer there is no product and both bills are 0.

> **Note:** Both ways give the same table. Only the bill is different.

## Coming Up With The Solution

### Example 1: four inputs, a hidden layer of five, one output, with one more layer of five between

The sizes are 4, 5, 5, 1. From the output: 1 · 5 · 5 + 1 · 5 · 4 = 45. From the input: 5 · 5 · 4 + 1 · 5 · 4 = 120.

**Why this example?** One output is the shape of every training loss, and it shows why training walks backwards.

### Brute force

Push each first input by 1 and carry the move through the network. It is right, but it is the input side's walk, even when the network ends in one number.

### Optimal

Scale the rows of each weight table by the slopes to get the layer Jacobians. From the output side the running table keeps the last layer's row count, so each earlier layer costs that count times its own size. From the input side it keeps the first input count, so each later layer costs its size times that. Add up both, then multiply in the cheaper order.

## Writing The Solution

Read the input, call `chain_and_bills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(the smaller of the two bills) and the extra space is O(the largest table on the way).

Common mistake: Scaling the columns by the slopes. The slope acts after the sum over the inputs, so it belongs to the output.

**Start from the narrow end of the chain; the table you carry stays thin.**
