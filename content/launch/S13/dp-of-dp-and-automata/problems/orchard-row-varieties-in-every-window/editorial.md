## Problem

**Count rows of `n` trees in `k` varieties where every `w` neighbours have at least `t` varieties.**

```text
Input     Output
4 4 3 3   36
```

The whole row is one window and needs all 3 varieties, which gives 6 · 6 = 36 rows.

## Understand The Problem

- Every window is checked, not only separate blocks.
- A row shorter than `w` is always fine.

> **Note:** `k` is large, so a state must not name varieties.

## Coming Up With The Solution

### Example 1: the last trees `A B A`

With `w = 4` three old trees matter. A has its last tree at the end and B in the middle, so two marks. The next tree is B in 1 way: its mark moves to the end. It is a new variety in `k - 2` ways. The first A can leave without any loss.

**Why this example?** It shows that an older copy of a variety is useless.

### Brute force

All `k^n` rows are too many. Patterns of equal trees are better, but 11 trees have 678570 of them.

### Optimal

In the last `w - 1` trees mark the last tree of each variety. The number of marks is the number of varieties. A new tree either brings an unseen variety, in `k` minus marks ways, or it takes the mark of one seen variety, in 1 way for each mark. Then the places shift by one, and a mark that falls out is a variety that is gone. If the window is full, drop moves with fewer than `t` varieties. There are at most `2^(w-1)` states.

## Writing The Solution

Read the input, call `countRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:orchard-row-varieties-in-every-run]]

The time complexity is O(n · w · 2^w) and the extra space is O(2^w).

Common mistake: leaving the mark on the first copy.

**Join two states when no future can tell them apart.**
