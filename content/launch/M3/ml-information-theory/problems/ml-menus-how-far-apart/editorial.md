## Problem

**Find the distance between every pair of rows, where each row is compared with the half-and-half mix of the two.**

```text
Input     Output
1         0.0000000 1.0000000 0.5579230
3 4       1.0000000 0.0000000 1.0000000
3 3 0 0   0.5579230 1.0000000 0.0000000
0 0 5 5
4 0 0 0
```

Rows 0 and 1 sell different dishes, so each is one bit from the mix and the distance is 1. Rows 0 and 2 share one dish, which gives 0.557923.

## Understand The Problem

- Only shares matter: ten times as many orders of every dish changes nothing.
- The table is the same when you swap rows and columns, and its diagonal is 0.
- `n` and `k` are different numbers, so check which axis you sum over.

> **Note:** The value under the root is called the Jensen-Shannon divergence. Unlike the KL divergence it is the same both ways and never infinite.

## Coming Up With The Solution

### Example 1: a tea stall and a bakery

Shares are 0.5, 0.5, 0 and 0, 0.5, 0.5. The middle menu is 0.25, 0.5, 0.25 with entropy 1.5 bits. Each menu alone has entropy 1. So 1.5 - 1 = 0.5 stays under the root, and the distance is 0.707107.

**Why this example?** The common dish adds nothing. The whole distance comes from the two dishes that only one place sells.

### Brute force

Three loops: row, row, dish. At the largest size that is 63 million steps in plain Python. Even with each pair done only once it takes far longer than the limit.

### Optimal

Write $\log_2 (p_i / m_i)$ as $\log_2 p_i - \log_2 m_i$. The parts with $m$ add up to the entropy of $m$, and the rest is minus half of each menu's own entropy. The own entropies are needed once per row. Then mix one row with all rows from it on, in one step, and take entropies along the dish axis; the other half of the answer is the same numbers mirrored. Put 1 in place of 0 inside the logarithm, so an empty dish adds 0.

## Writing The Solution

Read the input, call `menu_distances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 k) and the extra space is O(n^2 + n k).

Common mistake: Taking the root at once. For equal menus rounding can leave a value such as -0.0000000000000002, and its root is `nan`. Cut it to 0 first.

**Meet in the middle, and no zero can hurt you.**
