## Problem

**Measure how much each layer alone spoils the output when it is rounded, keep the worst `m` exact, and measure the network with all others rounded.**

```text
Input     Output
1         0.417600000 3.896100000
2 2 2 1   2
2 2 1     0.417600000
1 2
-1 1
1 0.4
-0.3 1
0 0.5
2
0.9
1
```

Rounding layer 2 throws away its second weight 0.9, which carries most of the answer, so it is the one to keep.

## Understand The Problem

- The error is read at the output of the whole network, always against the exact answer.
- Biases are never rounded, and the last layer has no ReLU.
- The mix is a new network and needs its own run.

> **Note:** Runs on a few hundred examples are enough in practice. The weights alone do not tell the story; the inputs decide which weights matter.

## Coming Up With The Solution

### Example 1: two layers of one number

The input is 1, the weights are 2 and 3, and the bias is 0, so the answer is 6. Say rounding makes them 2.5 and 2. Only layer 1: 7.5, squared miss 2.25. Only layer 2: 4, squared miss 4. Both: 5, squared miss 1, not 6.25.

**Why this example?** The two changes pull in opposite ways, so the sum of single errors is wrong.

### Brute force

Send every example through every changed network with loops over the weights. With 1,950 examples, 8 layers and about 25,000 weights, ten runs need some 500 million products, far too many.

### Optimal

Make the rounded copy of each matrix once. A run takes a list of matrices and pushes the whole batch through with `@`, so all rows are done together. Build each list by taking the copy where the layer is changed and the exact matrix elsewhere. Then choose `m` times the largest error left and run the last list.

## Writing The Solution

Read the input, call `keep_exact`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L * n * weights) and the extra space is O(n * d).

Common mistake: Ranking by the change of the weights themselves. A tiny change in an early layer can be made large by the layers behind it.

**Judge a layer by what it does to the answer, not by how it looks.**
