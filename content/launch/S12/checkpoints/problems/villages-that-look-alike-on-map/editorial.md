## Problem

**Count the groups of villages that a renumbering of the map can swap, and the size of the largest group.**

```text
Input   Output
6       5 2
1 2
1 3
2 4
2 5
3 6
```

The centre is village 1. Its two sides have different shapes, so villages 2 and 3 differ. Only the two leaves under village 2 can be swapped, which gives 5 kinds and a largest size of 2.

## Understand The Problem

- The names on the map carry no meaning. Only the shape matters.
- Two villages of one kind can be exchanged by a renumbering that keeps every road.
- One village gives `1 1`.

> **Note:** Every renumbering keeps the centre of the tree where it is. That is why the centre is the right root.

## Coming Up With The Solution

### Example 1: two equal arms and one longer arm

Take village 1 with arms 1-2, 1-3 and 1-4-5. The centre is village 1. Villages 2 and 3 are leaves under the same parent, so they are one kind. Village 4 has a child, so it differs. The kinds are {1}, {2, 3}, {4}, {5}, and the answer is 4 and 2.

**Why this example?** It shows that equal parent and equal shape are both needed.

### Brute force

Write the shape of the whole tree from each village and compare. That is n times the whole tree, far too slow for 50000 villages.

### Optimal

Peel leaves layer by layer until one or two villages remain. With two, put a helper node in the middle of their road and root there. Going bottom up, give every distinct sorted list of child numbers one new number. Then go top down and number each village by the pair of its parent's kind and its own shape number. Count the real villages per kind and skip the helper node.

## Writing The Solution

Read the input, call `kindsOfVillages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:villages-that-look-alike-on-ma-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: rooting at village 1, or using only one of two centres. Then mirror images look different.

**In a tree, alike nodes are alike all the way up to the centre.**
