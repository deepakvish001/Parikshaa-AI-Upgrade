## Problem

**Keep track of snowfalls that add more the farther down they reach, and report the total in a subtree.**

```text
Input     Output
4 4       29
1 2 2     28
1 1 1 2
1 2 5 0
2 1
2 2
```

Villages 3 and 4 are two steps below village 1 and one step below village 2. The first snowfall gives 1, 3, 5 and 5 cm to villages 1 to 4, and the second adds 5 cm to villages 2, 3 and 4. So the total from 1 is 29 and from 2 it is 28.

## Understand The Problem

- A snowfall at v touches only v and the villages below it.
- The amount grows by k for each road further down.
- A query adds up the whole subtree of w.

> **Note:** A snowfall can start above w, at w, or somewhere inside its subtree.

## Coming Up With The Solution

### Example 1: snow from above and from inside

Take the road 1, 2, 3. Snow at 1 with x = 1 and k = 1 gives 1, 2, 3. Snow at 3 with x = 4 adds 4 to village 3. Asked at 2 the total is (2 + 3) from above and 4 from below, so 9.

**Why this example?** One query mixes both kinds of snowfall, which have different formulas.

### Brute force

Add snow village by village and sum village by village. With 50000 villages and 40000 events this is about 2 billion steps.

### Optimal

For a village u below v, the amount is x + k(depth[u] - depth[v]) = (x - k depth[v]) + k depth[u]. If v is at or above w, the whole subtree of w gets it, so its total is size[w](x - k depth[v]) + k sumDepth[w]. Keep the sum of x - k depth[v] and the sum of k with range updates on blocks and read them at the position of w. If v is strictly below w, the whole snowfall lies inside, with the fixed total size[v] x + k(sumDepth[v] - depth[v] size[v]). Add it at the position of v and sum the block of w without w itself.

## Writing The Solution

Read the input, call `snowTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:snowfall-that-deepens-down-the-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: counting a snowfall at w twice, once from above and once from below.

**Split updates by ancestor or descendant of the query, and each kind becomes one simple data structure.**
