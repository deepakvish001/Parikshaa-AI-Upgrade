## Problem

**Count the pairs of junctions whose total friction is at most the smallest rating on their route.**

```text
Input      Output
4          4
1 2 2 10
2 3 3 5
3 4 4 4
```

Four routes pass: the three single pipes and junctions 1 to 3. The two routes that use the last pipe together with another one need more than 4.

## Understand The Problem

- Friction adds up along the route.
- Only the smallest rating of the route matters.
- Equality is safe, and a pair is counted once.

> **Note:** An arm that is already unsafe stays unsafe when it gets longer, since friction grows and the smallest rating cannot rise.

## Coming Up With The Solution

### Example 1: two arms of different strength

At junction 5 take arm A with friction 4 and rating 20, and arm B with friction 3 and rating 6. Together the friction is 7 and the smallest rating is 6, so the run is unsafe. It would look safe if you used A's rating.

**Why this example?** The limit of a joined route comes from the weaker arm.

### Brute force

Walk from every junction with the friction sum and smallest rating. That is 900 million steps for 30000 junctions.

### Optimal

Take the centroid. An arm from it has friction `s` and rating `m`, and the centroid itself is an arm with `s = 0` and infinite `m`. Two arms are safe when `s1 + s2 ≤ min(m1, m2)`. Sort the arms by `m` from large to small. When you handle an arm, all earlier ones have larger ratings, so the limit is its own `m`: count earlier arms with `s ≤ m - s`. This counts pairs from one branch too, so run the same count on each branch alone and subtract. Delete the centroid and repeat.

## Writing The Solution

Read the input, call `count_runs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:drip-runs-within-weakest-pipe-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: forgetting to subtract same-branch pairs, or checking a pair against the wrong arm's rating.

**Sort by the minimum, and a two-sided limit becomes a one-sided count.**
