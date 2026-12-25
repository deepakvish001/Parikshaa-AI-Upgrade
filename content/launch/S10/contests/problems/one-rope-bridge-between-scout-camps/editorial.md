## Problem

**For each hike, count the new trails that leave no camp unavoidable.**

```text
Input   Output
5 5 4   2
1 2     0
2 3     4
3 1     2
3 4
4 5
1 5
1 3
2 4
5 1
```

In hike 1 to 5 the unavoidable camps are 3 and 4. The side of camp 1 behind camp 3 is {1, 2}, and the side of camp 5 behind camp 4 is {5}. That gives 2 pairs.

## Understand The Problem

- A camp is unavoidable exactly when removing it separates `s` from `t`.
- The bridge must get around every such camp at once.
- Pairs are unordered, and each hike starts again from the old trails.

> **Note:** A new trail only adds routes, so it never creates a new unavoidable camp.

## Coming Up With The Solution

### Example 1: a chain of triangles

Take triangles that meet at camps A and B in a row. A hike from the first triangle to the last has both A and B unavoidable. The bridge needs one end among the first triangle's other camps and the other end among the last triangle's other camps.

**Why this example?** The camps of the middle triangle do not help: from there the bridge still goes through A or B.

### Brute force

Remove each camp, search, and intersect the two sides. That is `q · n` searches, hopeless at these limits.

### Optimal

Make a tree with a node for every camp and every block, and join a block to its camps. The unavoidable camps are the camp nodes strictly inside the tree path from `s` to `t`. To get around the first one, `c1`, one end of the bridge must be on the side of `s`; around the last one, the other end must be on the side of `t`. These sides sit inside the sides of all the other cut camps, so they are enough. Count camps with subtree sizes: it is the child subtree, or `n` minus the subtree of the cut camp. Finding the node two steps from `s` along the path uses the lowest common ancestor.

## Writing The Solution

Read the input, call `bridgeChoices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-rope-bridge-between-scout-run]]

The time complexity is O(n + m + q log n) and the extra space is O(n + m).

Common mistake: counting the whole subtree on the wrong side when the path goes up first.

**Nested sides mean only the two ends of the chain of cut vertices limit the answer.**
