## Problem

**Count the pairs of sites that read the same for at least `a[i] + a[j]` beads.**

```text
Input         Output
6             2
aabaab
2 1 1 1 1 3
```

Sites 1 and 4 share `aab` and need 3. Sites 2 and 5 share `ab` and need 2. The other pairs share too little, so the answer is 2.

## Understand The Problem

- Every probe has length at least 1, so a pair needs at least 2 common beads.
- The common stretch must end inside the strand.
- Both lengths of a pair count, so no site has a fixed need of its own.

> **Note:** The answer can be near 5 billion, so it needs 64 bits.

## Coming Up With The Solution

### Example 1: three sites that meet at two nodes

Take `zzzz` with lengths 1, 1, 2, 1. The suffixes form one long path. At the node of depth 3, site 2 meets site 1: `1 + 1` is at most 3, so they bond. At depth 2, site 3 with length 2 asks for stored lengths up to 0 and finds none. At depth 1 nothing can bond.

**Why this example?** It shows that the depth of the meeting node is the only thing that is compared.

### Brute force

Compare all pairs. That is about 5 billion pairs for 100000 sites.

### Optimal

In the suffix tree two sites meet at the node whose depth `d` is their common length. At each node keep the lengths of the largest child in a Fenwick tree. For every other child, ask for each site `x` how many stored lengths are at most `d - a[x]`, and only then insert the child. A site is inserted again only when its group at least doubles, so there are `O(n log n)` operations. Go up one heavy path at a time, without recursion.

## Writing The Solution

Read the input, call `bondingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:probe-sites-that-bond-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: inserting a site before the rest of its child has asked. Those sites already met at a deeper node.

**When a condition needs both partners, count it at the node where they meet.**
