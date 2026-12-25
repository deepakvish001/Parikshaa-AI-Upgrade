## Problem

**For each question, count pairs of trays at most D apart, with mint a first and mint b after it.**

```text
Input           Output
7 4 2           4
1 1 2 1 2 2 3   1
1 2             2
2 1             0
2 3
3 1
```

Mint 1 is in trays 1, 2 and 4, and mint 2 in trays 3, 5 and 6. With D = 2, trays 1 and 2 both reach tray 3, and tray 4 reaches trays 5 and 6. That gives 4.

## Understand The Problem

- `mint[i]` is the mint of the coin in tray `i`.
- The pair needs `i < j` and `j - i ≤ D`, so `(a, b)` and `(b, a)` can differ.
- A mint with no coin gives 0.

> **Note:** With a = b, a coin never pairs with itself, because i < j.

## Coming Up With The Solution

### Example 1: one big mint and one small mint

Take trays with mints 2 2 2 9 2 and D = 2, and ask (9, 2). The coin of mint 9 is in tray 4, and only tray 5 comes after it within 2 trays. So the count is 1. For (2, 9), trays 2 and 3 reach tray 4, so the count is 2.

**Why this example?** It shows that the order matters and that the small mint is cheap to handle.

### Brute force

For every question, look at each coin of mint a and check the next D trays. One question can cost about n · D steps, far too slow.

### Optimal

Keep the tray list of every mint and pick a size limit near √n. If mint a is longer than the limit, walk the row once, keeping how many coins of a lie in the last D trays, and add that number to the mint of the current tray. This fills the answer for every b, so keep the table. If only mint b is long, do the same from right to left. There are at most about √n long mints. If both are short, walk the two lists together with two pointers that bound the trays in (i, i + D].

## Writing The Solution

Read the input, call `mintPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mint-pairs-within-few-trays-run]]

The time complexity is O((n + q) · √n) and the extra space is O(n · √n).

Common mistake: walking both lists for every question; one huge mint then repeats the same long walk thousands of times.

**Precompute for the few big groups and work directly for the small ones.**
