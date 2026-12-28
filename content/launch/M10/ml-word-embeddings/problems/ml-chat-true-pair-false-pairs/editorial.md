## Problem

**Draw the false words, measure the loss, and move both tables one step down its slope.**

```text
Input         Output
1             1.386294
3 2 1 1 1 1   1.000000 -2.000000
1 1 2         1.000000 1.000000
0 0           2.000000 2.000000
1 1           1.000000 0.000000
2 2           0.000000 4.000000
1 0           2.000000 0.000000
0 4
2 0
0 2 0.3
```

Both scores are 0, so each part costs ln 2 and has a slope of one half in size. The centre gets 0.5 · (2, 0) - 0.5 · (0, 4) = (1, -2).

## Understand The Problem

- `A` and `C` are two tables: a word has one vector as a centre and another as a neighbour.
- The mean over pairs divides every slope by $n$.
- A dropped false word leaves $k - 1$ others; the mean still divides by $n$ only.

> **Note:** Scoring all $V$ words for each pair would be the full softmax. A few false words give a cheaper signal in the same direction.

## Coming Up With The Solution

### Example 1: one number a vector

Centre 2, near 1, one false word 0.5, rate 1. The scores are 2 and 1, with sigmoids 0.881 and 0.731. The slopes are -0.119 and 0.731. The centre's gradient is -0.119 · 1 + 0.731 · 0.5 = 0.246, so it moves to 1.754. The near word moves up by 0.238, the false one down by 1.462.

**Why this example?** The false word has the larger slope, so it moves most: a mistake pulls harder than something nearly right.

### Brute force

For every draw add shares from the start, then loop over $d$ numbers. With 50,000 draws and 1000 words that is up to 50 million additions before any gradient.

### Optimal

Search the running sums for all draws at once. Put near and false words in one table of $k + 1$ columns, with sign -1 for the near one. With $x$ = sign · score, every cost is $\ln(1 + e^{x})$, which `np.logaddexp(0, x)` finds safely, and every slope is sign · $\sigma(x)$. Multiply by 0 where a word is dropped. Collect the rows with `np.add.at`, and only then move both tables.

## Writing The Solution

Read the input, call `one_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(V + n · k · (log V + d)) and the extra space is O(V · d + n · k · d).

Common mistake: Writing `C[words] -= ...`. When a word appears ten times in the batch, nine of its gradients vanish without any error.

**Pull one, push a few, and let repeats add up.**
