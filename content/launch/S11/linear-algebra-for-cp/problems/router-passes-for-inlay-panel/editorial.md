## Problem

**Make the target with the fewest passes and print them.**

```text
Input   Output
3 3     2
110     101 110
011     011 011
101
```

The third row `101` is the XOR of the first two, so two patterns are enough: `110` and `011`. Row 3 takes both.

## Understand The Problem

- A pass flips a rectangle that may be spread out: chosen rows times chosen columns.
- Flipping twice cancels, so everything is XOR.
- The order of passes does not matter.

> **Note:** Any shortest set of passes is accepted, so yours may differ from the sample.

## Coming Up With The Solution

### Example 1: two patterns, four rows

Take rows `1100`, `0011`, `1111`, `0000`. The first two become patterns. The third is their XOR, so it joins both passes, and the fourth joins none. Two passes.

**Why this example?** It shows that equal rows are not the only rows that come free.

### Brute force

Search all panels step by step with every possible pass. It works only for tiny panels.

### Optimal

With `k` passes every row is a XOR of the `k` column sets, so `k` is at least the rank of the rows. A basis of the rows reaches that bound. Reduce each row by the basis and note which vectors you used. If something is left, it becomes a new vector, and the row uses it too. Vector `k` is the column set of pass `k`; the rows that used it are its row set.

## Writing The Solution

Read the input, call `routerPasses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:router-passes-for-inlay-panel-run]]

The time complexity is O(n · m · min(n, m) / 64) and the extra space is O(n · m / 64).

Common mistake: forgetting that a row that adds a new vector also needs the older vectors used while reducing it.

**The fewest rank-one pieces that add up to a matrix is its rank.**
