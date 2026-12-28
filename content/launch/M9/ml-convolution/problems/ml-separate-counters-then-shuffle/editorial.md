## Problem

**Run layers whose channels are split into groups, shuffle after each, and tell which inputs can reach which outputs.**

```text
Input         Output
1             3.000000
1 2 1 1 1 0   15.000000
3 5           6.000000
4 2 1 1       21.000000
1 2 3 4       1 0
0 0 0 1       0 1
              1 0
              0 1
```

Each counter sees one input channel and makes two outputs; the shuffle turns 3, 6, 15, 21 into 3, 15, 6, 21.

## Understand The Problem

- The number of groups may change from layer to layer.
- The last layer is shuffled as well.
- `reach` is about connections, not about the values of the weights.

> **Note:** With `g` groups a layer has `g` times fewer weights and products. The shuffle costs nothing but a new order, and it repairs what the split breaks.

## Coming Up With The Solution

### Example 1: six channels in two groups

Name the outputs of the groups `a0 a1 a2` and `b0 b1 b2`. As a table with one row a group, read column by column, they become `a0 b0 a1 b1 a2 b2`. If the next layer has two groups, the first gets `a0 b0 a1` and the second `b1 a2 b2`. Both hold channels of `a` and of `b`, so after two layers every input reaches every output.

**Why this example?** Three channels in two groups show that the table and its transpose are not the same.

### Brute force

Compute every output number with nested loops. The largest test has about 60 million products, too many for plain Python loops.

### Optimal

Each group is a small ordinary layer: take its slice of channels, and one tensor product over all windows gives its outputs. Join the groups and add the bias. For the shuffle write the channel numbers as a table of shape `(g, M/g)`, transpose it and flatten: this is the new order. For the ways start with the identity table. In every layer all outputs of a group get the union of the group's rows, and the rows then follow the same new order.

## Writing The Solution

Read the input, call `counters_and_shuffle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L N M oh ow (C/g) kh kw), in g matrix products a layer, and the extra space is O(N C H W kh kw / g).

Common mistake: Reshaping to `(M/g, g)`. That is the reverse shuffle, and it hides when both numbers are equal.

**Split to save work, shuffle to let the groups talk.**
