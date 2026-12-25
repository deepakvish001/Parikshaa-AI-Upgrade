## Problem

**For each trip of a trolley along a route, find the total coal thrown off.**

```text
Input         Output
4 5           2
1 1 2         7
1 4 3 5 20    10
2 4 3 2
1 2 2 10 12
2 4 3 2
2 3 4 2
```

The third trolley goes the other way. It meets cave 2 late, with 12 tonnes, so 22 is cut to 12 and 10 tonnes are lost.

## Understand The Problem

- `p` gives the tree: the cave above each cave.
- A line of kind 1 replaces the numbers of all posts on a route.
- A line of kind 2 is directed: `u` to `v` and `v` to `u` can differ.

> **Note:** The coal thrown off is start plus all coal added minus the coal at the end. So only the final load is needed.

## Coming Up With The Solution

### Example 1: two posts in both directions

Post P adds 4 with limit 10. Post Q adds 5 with limit 7. P then Q: at most min(10 + 5, 7) = 7 remains. Q then P: at most min(7 + 4, 10) = 10 remains. Both ways add 9. A trolley with 3 ends with 7 or with 10.

**Why this example?** The added coal is the same both ways, but the limit is not, so a block needs two limits.

### Brute force

Walk each route post by post. In a line of 60000 caves with 30000 lines this is 1800 million steps.

### Optimal

"Add A1, keep at most B1" followed by "add A2, keep at most B2" is "add A1 + A2, keep at most min(B1 + A2, B2)". So every block is one pair. Cut the tree into heavy chains, with a segment tree on each. A node keeps A and the limit for both directions. Setting `k` posts gives `(k·a, c)`, because `a` is never negative. A trip climbs from `u` with the upward limits, then goes down to `v` with the downward limits. The pieces of the way down are found from `v` upwards, so use them in reverse.

## Writing The Solution

Read the input, call `coalThrown`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coal-thrown-off-the-trolley-run]]

The time complexity is 1.5 and the extra space is O(n).

Common mistake: using 0 as the sign for "nothing waits here" in the lazy mark. A post with `a = 0` is a real post with a real limit.

**If two rules in a row make a rule of the same shape, a segment tree can hold them; for a tree route keep both directions.**
