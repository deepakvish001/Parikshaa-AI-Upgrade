## Problem

**Find the longest path in the village tree with no two mud roads next to each other.**

```text
Input   Output
5       16
1 5 1
1 7 1
2 3 0
1 8 0
```

The two mud roads at village 1 cannot be used together. The best route uses the mud road to village 2 and the tar road to village 5, giving 16.

## Understand The Problem

- The route is a path, so it turns at most once, at its top village.
- The mud rule applies to the two roads that meet at the top village too.
- A single village is a route of length 0.

> **Note:** Villages have bigger numbers than their parents, so going backwards finishes all children first.

## Coming Up With The Solution

### Example 1: three roads at one village

Village 1 has roads of 7 mud, 6 mud and 2 tar. The best two are 7 and 6, but both are mud. So join 7 with the tar road: 9. That beats 6 with tar, which is 8.

**Why this example?** The two longest branches are not always allowed together.

### Brute force

Walk from every village along all allowed paths. With 40000 villages that is more than a billion steps.

### Optimal

A branch is a path going down from a village through one child. Its length is the road plus the best continuation: any branch of the child after a tar road, only a tar-first branch after a mud road. At the parent keep two numbers, the best branch and the best tar-first branch. A new mud branch pairs with the second, a new tar branch with the first. Update the answer before adding the new branch, so both sides come from different children.

## Writing The Solution

Read the input, call `longestRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rural-bus-longest-route-mud-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: applying the mud rule inside a branch but forgetting it where two branches meet.

**In tree DP keep one best value for each kind of first edge.**
