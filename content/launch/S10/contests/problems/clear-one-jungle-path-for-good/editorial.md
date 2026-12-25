## Problem

**Make one path thickness 0 so that the sum over all pairs of the largest thickness on the route is smallest.**

```text
Input   Output
5       41 3
5 1 9
1 2 1
2 3 8
3 4 1
```

Path 3 first joins camps {1, 2} with camps {3, 4}, so four pairs need 8. After clearing it they need only 0 or 1, and the total falls by 29 to 41.

## Understand The Problem

- The need of a pair is a largest value, not a sum.
- Clearing a path changes only pairs whose largest path it is.
- The answer is the smallest sum, then the smallest path number.

> **Note:** Among paths of equal thickness, any order of joining gives the same savings.

## Coming Up With The Solution

### Example 1: two groups joined by one path

Join group A and group B with path `e`. Camp `x` in A has value `f(x)`, the largest thickness to the end of `e` in A. Camp `y` in B has `g(y)`. Before clearing, the pair needs `w_e`; after, it needs `max(f(x), g(y))`. Pairs that did not need `w_e` keep their thicker path.

**Why this example?** It shows that each path can be judged alone, using only the two groups it first joins.

### Brute force

Recompute the sum once per path: `O(n^2 log n)`.

### Optimal

Join paths from thinnest to thickest and record each join as a new node above the two groups. For a camp, its ancestors give the values to every other camp: camps first met at ancestor `p` have value `w_p`. So walk from the endpoint in the smaller group up to that group's node; every camp of the smaller group is counted once, `O(n log n)` in all. For each value `z`, jump from the other endpoint to the highest ancestor `t` with thickness at most `z`: its `size_t` camps give `z` each, and the rest give their own values, read as a difference of prefix sums. Heavy chains make the jump fast.

## Writing The Solution

Read the input, call `bestClearing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clear-one-jungle-path-for-good-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: taking the thickest path, or walking up the bigger side, which can be very deep.

**Loop over the smaller side and ask the bigger side.**
