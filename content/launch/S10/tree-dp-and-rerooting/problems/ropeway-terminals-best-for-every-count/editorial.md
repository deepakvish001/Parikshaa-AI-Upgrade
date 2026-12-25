## Problem

**For every number of terminals, find the largest total earning of the tracks.**

```text
Input     Output
3         0 10 10 2
1 2 5 1
2 3 5 1
```

On the line of three villages, one terminal in the middle touches both tracks once and earns 10, and so do two terminals at the two ends.

## Understand The Problem

- A track looks only at its own two ends.
- The count is exact: a terminal must be built even if it lowers the earning.
- `k` runs from 0, so there are `n + 1` answers.

> **Note:** Because a track needs only its two ends, a parent needs to know just one thing about a child: whether it has a terminal.

## Coming Up With The Solution

### Example 1: a star with a centre

Take a centre with two leaves, each track earning 4 for one end and 9 for two. With one terminal the centre earns 8, a leaf only 4. With two, the centre and a leaf earn 9 + 4 = 13. With all three, 18.

**Why this example?** It shows how the choice at the centre changes what each leaf is worth.

### Brute force

Try every set of villages and keep the best for each size. That is `2^n` sets, far too many for 2000 villages.

### Optimal

Root at village 1. For each village keep two arrays indexed by the number of terminals in its subtree: one for no terminal here, one for a terminal here. To attach a child, first fold the child's two arrays and the track's earning into two arrays, one for each state of the parent. Then combine them with the parent's arrays by trying every split of the count. Bound both loops by the sizes. Each pair of villages is then counted in only one merge, the one where their subtrees meet, so the whole work is about `n²`.

## Writing The Solution

Read the input, call `terminalEarnings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ropeway-terminals-best-for-eve-run]]

The time complexity is O(n^2) and the extra space is O(n^2) at worst.

Common mistake: looping up to `n` in every merge, which turns `n²` into `n³`.

**A tree knapsack is O(n²) only when the loops stop at the sizes already merged.**
