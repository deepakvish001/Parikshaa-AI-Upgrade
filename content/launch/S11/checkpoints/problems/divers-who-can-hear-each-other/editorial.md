## Problem

**For each chamber count the chambers within the smaller of the two reaches.**

```text
Input       Output
5           1 3 2 3 1
1 2 1 4 4
1 2
2 3
3 4
4 5
```

The five chambers are a line. Diver 2 reaches 2 tunnels, so it pairs with divers 1, 3 and 4. Diver 3 reaches only 1, so it pairs with 2 and 4 but not 5.

## Understand The Problem

- The condition is `distance ≤ min(r[i], r[j])`.
- Reach 0 gives no partner, since two divers are never in one chamber.
- The answer has one count for each chamber.

> **Note:** A count can be n - 1, so all counts fit in 32 bits, but their sum does not need to.

## Coming Up With The Solution

### Example 1: a path of three chambers

Take the path 1, 2, 3 with reaches 2, 1, 5. Divers 1 and 2 are 1 apart, within both. Divers 2 and 3 too. Divers 1 and 3 are 2 apart: diver 1 reaches it, diver 3 reaches it, so they are partners. The counts are 2, 2, 2.

**Why this example?** A pair needs both radios, and the way may go through a third chamber.

### Brute force

Search the tree from every chamber. That is about 1.6 billion steps for 40000 chambers.

### Optimal

Take a centroid. Every pair of its part either passes through it or lies inside one branch, which is handled later. For a pair through it the distance is `d(i) + d(j)`, so the two conditions become `d(j) ≤ r[i] - d(i)` and `d(i) ≤ r[j] - d(j)`. Drop chambers with `r < d`. Go over the chambers by falling `d`, put into a Fenwick tree every `j` with `r[j] - d(j)` at least the current `d`, indexed by `d(j)`, and ask how many are at most `r[i] - d(i)`. Run this once for the whole part and once for each branch with a minus sign. A chamber counts itself in both runs, except the centroid, which must be lowered by 1.

## Writing The Solution

Read the input, call `countPartners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:divers-who-can-hear-each-other-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: Testing only the reach of the asking diver.

**A condition on both ends turns into two inequalities at a centroid.**
