## Problem

**Count the colourings of a numbered circle with exactly k equal neighbour pairs and no three equal in a row.**

```text
Input   Output
4       24
4 3 1   0
3 5 2   2
6 2 0   24
4 4 2
```

In sample 1 the first question has one matching pair among 4 cots. There are 4 places for it. Gluing the two cots leaves a circle of 3, which has 6 colourings with 3 colours. So the answer is 24.

## Understand The Problem

- Cots are numbered, so rotations count separately.
- A matching pair is one of the n neighbouring pairs, including cot n with cot 1.
- Two matching pairs that share a cot would make three equal in a row.

> **Note:** If k is more than half of n, the pairs cannot stay apart and the answer is 0.

## Coming Up With The Solution

### Example 1: two pairs on a circle of four

With n equal to 4, k equal to 2 and 3 colours, the pairs are either edges 1-2 and 3-4, or 2-3 and 4-1. Gluing leaves a circle of 2, which needs two different colours: 6 ways. The answer is 12.

**Why this example?** The second choice uses the edge from cot 4 to cot 1, which a straight-row formula forgets.

### Brute force

Try all m to the power n colourings. It works only for tiny circles.

### Optimal

First fix which pairs match; they may not touch. Count choices of k such edges on a circle: if the edge n-1 is free, it is a row choice C(n-k, k); if it is taken, its two neighbours are not, giving C(n-k-1, k-1). Glue every chosen pair into one cot. What remains is a circle of t = n - k cots where all neighbours must differ. Its number of colourings is (m-1)^t + (-1)^t (m-1). Multiply both counts. Factorials give each binomial at once.

## Writing The Solution

Read the input, call `countColourings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:blankets-around-the-round-hall-run]]

The time complexity is O(N + q log N), N is the largest n and the extra space is O(N).

Common mistake: treating the circle as a row, either when choosing pairs or when colouring.

**Decide where the equal pairs are, glue them, and count a proper colouring of what is left.**
