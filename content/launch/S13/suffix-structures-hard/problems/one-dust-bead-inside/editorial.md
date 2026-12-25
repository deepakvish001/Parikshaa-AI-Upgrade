## Problem

**For every design count the places that turn into the design when one inner bead is taken out.**

```text
Input        Output
cabacbabca   2
2            2
cabc
aca
```

For `cabc` the places are `cabac` and `cbabc`, with the dust `a` and `b`. For `aca` they are `acba` and `abca`, both with the dust `b`.

## Understand The Problem

- The dust bead has one design bead on each side at least.
- A dust bead of the same type as its neighbour can be taken out in several ways, but the place counts once.
- An exact copy with an extra bead at its end is not a dusty copy by itself.

> **Note:** The same design can be asked more than once, and every answer is at most `|s|`.

## Coming Up With The Solution

### Example 1: one place with two good splits

Take the strand `aabb` and the design `abb`. The whole strand is the only place. Taking out bead 2 gives `abb`, so `j = 1` is good. Taking out bead 3 gives `aab`, so `j = 2` is not. For the design `aab` it is the other way round. Now take `aaab` and `aab`: both `j = 1` and `j = 2` are good, and one pair is subtracted: 2 - 1 = 1.

**Why this example?** The last case is the one that a plain sum over the splits counts twice.

### Brute force

Compare every design with every place. Many short designs already need 2 billion comparisons.

### Optimal

Split the design after `j` beads. The first part must end right before the dust and the second part must start right after it. Sort all prefixes of the strand by reversed text and all suffixes by text. Both parts are ranges there, so a split is a rectangle, and every position of the strand is a point. The good splits of one place are consecutive. So count the splits and subtract the neighbouring pairs. Splits `j` and `j + 1` are both good exactly when the first `j + 1` beads are followed directly by the design from bead `j + 1` on. This is a rectangle over a second set of points.

## Writing The Solution

Read the input, call `dustPlaces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-dust-bead-inside-run]]

The time complexity is O((|s| + total) log |s|) and the extra space is O(|s| + total).

Common mistake: skipping splits between equal design beads. Dust of another type can sit exactly there.

**Consecutive good choices count once as choices minus neighbouring pairs.**
