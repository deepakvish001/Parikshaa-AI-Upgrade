## Problem

**Find the table closest to `A` that is made of one number per row, one per column and $k$ layers, and say how much is left.**

```text
Input   Output
2       2.00000
2 2 0   0.00000 3.00000
1 2     4.00000 7.00000
3 8     0.00000
2 2 1   1.00000 2.00000
1 2     3.00000 8.00000
3 8
```

With no layers the best table is 0, 3, 4, 7. The rest is 1, -1, -1, 1, which is one single layer, so with `k` = 1 nothing is left.

## Understand The Problem

- $r$, $c$ and the layers are chosen together, not one after another.
- The rest after the means has at most $\min(m, n) - 1$ layers.
- Without $r$ and $c$ the closest table is simply the $k$ strongest singular layers.

> **Note:** Do not take the layers first and the means after. The strongest layer of a table far from zero mostly describes its mean and wastes a layer on it.

## Coming Up With The Solution

### Example 1: a table with a large mean

Take rows (10, 12) and (14, 12). The row means are 11 and 13, the column means 12 and 12, the overall mean 12. The means give rows (11, 11) and (13, 13). What remains is (-1, 1) and (1, -1), of length 2. So the leftover is 2 for `k` = 0 and 0 for `k` = 1.

**Why this example?** Every row and every column of what remains adds up to 0. That is the check to make.

### Brute force

Improve $r$, $c$, $u$ and $v$ in turn, each with the others fixed. It creeps to the answer, slowly when two layers are nearly equal.

### Optimal

Let $H$ be the step that takes row and column means out. For fixed layers $L$ the best $r$ and $c$ are the means of $A - L$, so the leftover is $H(A) - H(L)$. $H(L)$ again has at most $k$ layers. So the leftover is never smaller than that of the best $k$ layers for $H(A)$. Taking exactly those reaches it, because their means are 0 already. Then add the means back.

## Writing The Solution

Read the input, call `closest_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n · min(m, n)) and the extra space is O(m · n).

Common mistake: Counting $r$ and $c$ as two free layers. A layer may have any two lists; $r$ and $c$ each have a side made of ones.

**First remove what the simple numbers can explain, then spend the layers on the rest.**
