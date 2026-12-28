## Problem

**Carry out a list of pair moves that raise $D$ and keep the balance of the multipliers.**

```text
Input     Output
1         2 0.250000000
3 2 1 0   0.500000000 0.750000000 0.250000000
1 -1 1
0 0 0
2 0 1
0 2 1
1 1 4
0 1
2 1
```

The first pair goes from 0, 0 to 0.5, 0.5. In the second pair both grow by 1 / 4, so row 1 ends at 0.75.

## Understand The Problem

- Each pair uses the multipliers and the $b$ left by the pair before it.
- A flat or upward curve has its best place at an end of the interval.
- A skipped pair changes nothing, and it is not counted.

> **Note:** The bend $\eta$ is a squared distance when $K$ holds dot products, so it is never negative then. Two equal rows make it 0, and a table filled in by hand can make it negative.

## Coming Up With The Solution

### Example 1: a pair that hits the wall

The labels are 1 and -1, $C$ is 1, the multipliers are 0.5 and 0.2, the slope is 3 and the bend 2. The top is at 0.2 + 1.5 = 1.7. The difference -0.3 is fixed, so $H$ is 0.7. The pair moves to 1 and 0.7.

**Why this example?** The second multiplier alone could go up to 1; its partner stops it earlier.

### Brute force

Work out all of $D$ at three trial points for each pair. With 300 rows and 5000 pairs that is over a billion terms.

### Optimal

Two dot products with columns of `K` give the errors. The labels tell if the sum or the difference is fixed, and so $L$ and $H$. For a downward curve the step is slope over $\eta$, cut to the interval. Otherwise compare $G$ at both ends. The partner changes by $-y_i y_j$ times the step. The errors from before the move are enough for $b$.

## Writing The Solution

Read the input, call `run_pairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q · n) and the extra space is O(n).

Common mistake: Cutting $\alpha_j$ to 0 and $C$ only. Then $\alpha_i$ must be cut as well, and the balance is lost.

**One moves, the other pays, and the box says when to stop.**
