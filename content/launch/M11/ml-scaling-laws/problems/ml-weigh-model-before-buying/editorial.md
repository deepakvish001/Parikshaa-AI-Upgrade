## Problem

**Count the parameters, training flops, training memory and cache of a decoder from its sizes.**

```text
Input                    Output
1                        236 6240 2832 24
10 4 1 2 1 8 0 3 5 2 1
```

The model stores 236 numbers. It multiplies a token by only 184 of them, because the embedding and the norms are left out of the flops.

## Understand The Problem

- $P$ says what must be stored, and $M$ says what a token is multiplied by.
- Fewer key-value heads make only the keys, the values and the cache smaller.
- Adam's two numbers take 4 bytes each, even when weights take 1 or 2.

> **Note:** The 3 in the formula is one forward pass and a backward pass that costs about two. The part with $s$ is attention itself: scores and weighted sums over the row.

## Coming Up With The Solution

### Example 1: a toy with two layers

Take V = 10, d = 6, L = 2, h = 3, g = 1, f = 5, tied. A head is 2 wide. Attention is 36 + 12 + 12 + 36 = 96 and feed-forward is 90, so a layer has 186 and two norms add 12. The total is 60 + 2 × 198 + 6 = 462. A token meets 372 + 60 = 432 numbers.

**Why this example?** It has a tied table and fewer key-value heads, the two places where the two counts part.

### Brute force

List every matrix of every layer and add them up. That is only some hundred additions, but the list is easy to get wrong by one piece.

### Optimal

Count one layer, $2d^2 + 2dgk + 3df$, and multiply by `L`. Add the table once more to $M$ in every case, and to $P$ only when the head is its own. Memory is $P(2p + 8)$ and the cache is $2Lgk \cdot s \cdot b \cdot p$. Python integers have no upper limit, so every digit stays right.

## Writing The Solution

Read the input, call `weigh_model`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: Letting NumPy's 64-bit integers hold the flops. They wrap around without stopping the program and can even turn negative.

**Ask of each matrix two questions: is it stored, and is it multiplied?**
