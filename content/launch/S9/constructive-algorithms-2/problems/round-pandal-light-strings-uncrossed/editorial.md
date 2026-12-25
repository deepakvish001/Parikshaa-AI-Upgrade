## Problem

**Tie `d[i]` strings at every pole with no crossing, using at most `n` bundles.**

```text
Input     Output
4         YES
3 2 2 1   3
          1 2 2
          3 1 1
          3 4 1
```

Poles 1 and 2 take 2 strings. Then 4 ends remain and pole 3 wants 2 of them, so poles 1 and 4 join pole 3.

## Understand The Problem

- A string uses one end at each of two different poles.
- Parallel strings between the same poles are one bundle.
- Counts reach `10^9`, so single strings cannot be listed.

> **Note:** The total can be `3·10^13`: use 64-bit integers.

## Coming Up With The Solution

### Example 1: five poles

Counts 2, 2, 1, 1, 2, half is 4. Poles 1 and 2 take 2 (no other pole may exceed 2 after that). Left: 1, 1, 2 at poles 3, 4, 5. Pole 5 holds half of 4, so poles 3 and 4 join it.

**Why this example?** It shows the moment where a pole reaches half and the rest becomes forced.

### Brute force

Try every number of strings for every pair of poles without crossings. It works only for a handful of small counts.

### Optimal

It is possible exactly when the total is even and no pole wants more than half. Keep the poles still in need in circle order. A string between two neighbours in this ring can never be crossed later, because only finished poles lie between them. Join the first two by `t = min(d_u, d_v, half − M)`, where `M` is the largest need among the others, found with a max segment tree. This keeps the condition true. Each step finishes a pole, or makes one pole exactly half; then every other pole sends all it needs to that pole, and strings from one pole never cross. So at most `n` bundles are used.

## Writing The Solution

Read the input, call `hangStrings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-pandal-light-strings-unc-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: joining the two largest counts. The total works out, but the strings cross.

**Pair neighbours, and watch the one who is about to become half.**
