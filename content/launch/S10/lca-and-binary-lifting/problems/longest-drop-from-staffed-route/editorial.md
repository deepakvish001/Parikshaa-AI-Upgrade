## Problem

**For each route from `a` to `b`, find the largest distance from any pole to that route.**

```text
Input          Output
7 2            20
1 1 2 2 3 4    24
4 3 2 20 5 1
7 6
6 1
```

In the first plan only pole 5 is off the route, and it hangs 20 m from pole 2. In the second plan poles 4, 5 and 7 hang from pole 1 through pole 2, and the farthest is pole 5 at 24 m.

## Understand The Problem

- The network is a tree with pole `1` as root.
- A pole on the route has distance 0.
- Lengths are large, so distances need 64 bits.

> **Note:** Cut the route out. What is left hangs from single route poles, so each piece can be measured from the pole it hangs on.

## Coming Up With The Solution

### Example 1: a pole with three branches

Pole 1 has three children with lines of 5, 3 and 2 metres. The route goes from child to child through pole 1, using the 5 m and the 3 m lines. The only piece left at pole 1 is the third branch, so the answer is 2.

**Why this example?** The two longest branches are exactly the ones the route uses. Keeping only two would lose the answer.

### Brute force

For each plan, spread out from all route poles and take the largest distance. It costs about n per plan, 900 million steps in all.

### Optimal

From the last pole up, keep the three longest branches below every pole. From the first pole down, find the longest walk that leaves through the parent. For a pole `v`, call the best branch of its parent that does not pass through `v` its side value, and lift the maximum of side values. A plan is split at the meeting pole. Each end adds its own longest branch and the side values up to just below the meeting pole. The meeting pole adds its walk upwards and its longest branch that the route does not use.

## Writing The Solution

Read the input, call `longestReach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-drop-from-staffed-rout-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: using the longest branch of a route pole even when the route goes into that very branch.

**Around a path, only what hangs off it counts, and the meeting pole loses two branches.**
