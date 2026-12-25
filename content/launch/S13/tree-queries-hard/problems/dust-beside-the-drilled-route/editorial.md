## Problem

**Drillings put dust on the caves beside a route; find the dust on a given route.**

```text
Input         Output
7 6           7
1 2 2 3 4 1   10
1 5 7 2       5
1 3 5 5
2 6 7
1 6 6 3
2 6 7
2 2 2
```

Cave 4 gets 2 from the first drilling and 3 from the third, and cave 2 gets 5 from the second. The route 6 to 7 holds both, so it goes from 7 to 10.

## Understand The Problem

- A drilled cave gets nothing from its own drilling.
- The caves beside a route are the other children of its caves, and the cave above its highest cave.
- A question can cross many old side caves at once.

> **Note:** A route can have thousands of side caves, so we may not touch them one by one.

## Coming Up With The Solution

### Example 1: a small mine with one drilling

Take caves 1, 2, 3, 4 with 2 under 1 and 3, 4 under 2. Drill from 3 to 3 with x = 6. Then S is 6 at cave 3 and 0 elsewhere. Cave 2 is above the route and gets 6. Caves 1 and 4 get 0. Down to cave 4 the sum is 6, down to cave 3 it is also 6.

**Why this example?** The cave above the route is the only one that is not a child of a drilled cave, so it needs its own correction.

### Brute force

Mark the route and visit all its neighbours. With 40000 caves in a line and 40000 lines that is over a billion steps.

### Optimal

Let `S(w)` be the total `x` of drillings through `w`. The value `S(above w) - S(w)` is right for all caves but two: the highest cave of a route needs `+x`, and the cave above it needs `+x`. Add from cave 1 down to `w`: the terms cancel, and `-S(w)` is left with the corrections on the way. `S(w)` is a sum over the part below `w` of `+x` at both ends, `-x` at the highest cave and `-x` above it. A correction at a cave counts for its whole part. So two Fenwick trees on a walk order are enough, and a route is two such sums minus two.

## Writing The Solution

Read the input, call `dustOnRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dust-beside-the-drilled-route-run]]

The time complexity is 1.5 and the extra space is O(n).

Common mistake: forgetting the cave above the route when it is cave 1.

**Before you build a heavy structure, write the value of a node as a difference and see whether a path sum cancels.**
