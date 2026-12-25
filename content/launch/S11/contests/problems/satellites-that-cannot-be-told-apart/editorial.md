## Problem

**For each vertex of a labelled tree, find how many vertices a symmetry of the tree can move it to.**

```text
Input         Output
6             1 2 2 2 2 1
7 3 3 2 2 9
1 2
1 3
2 4
3 5
1 6
```

The two arms through 2 and 3 are copies, so their vertices form pairs. The centre 1 and the single model 9 stay where they are.

## Understand The Problem

- A symmetry keeps links and models.
- The count includes the satellite itself, so it is at least 1.
- Numbers of satellites do not matter for being twins.

> **Note:** Every symmetry of a tree keeps its centre in place. So after rooting at the centre, a symmetry can only permute equal sibling subtrees, level by level.

## Coming Up With The Solution

### Example 1: equal leaves under different parents

Take a root with two children of models 2 and 3, and one leaf of model 4 under each. The two leaves have the same shape, but their parents are not twins, so each leaf is alone in its class.

**Why this example?** It shows that the shape of the subtree alone is not enough.

### Brute force

Write the canonical form of the tree from every root and compare the forms. That is quadratic, far too slow for 40000.

### Optimal

Find the centre by peeling leaves layer by layer. With two centres, place a new vertex with its own model between them. From the leaves up, give each pair (model, sorted child numbers) one number. Then go from the root down and number each pair (class of parent, subtree number). Vertices with one class are exactly the twins, so count the class sizes.

## Writing The Solution

Read the input, call `twins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:satellites-that-cannot-be-told-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: rooting at satellite 1, or grouping by subtree number only.

**Shape numbers go up the tree, symmetry classes come down it.**
