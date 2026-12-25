## Problem

**Find the highest possible summit of an up-then-down walk of length at most T, and the shortest such walk.**

```text
Input             Output
4 4 20            300 11
100 300 500 200
1 2 5
2 4 6
1 3 15
3 4 10
```

The walk 1, 2, 4 has summit 300 and length 11. Village 3 is higher, but the shortest up-then-down walk over it is 25 metres, which is more than 20.

## Understand The Problem

- A step is allowed in the first half if the height does not drop, and in the second half if it does not rise.
- Walking a village or a path twice is fine, so the walk may climb a spur and come back.
- Among equal summit heights only the shortest length matters.

> **Note:** Level steps are allowed in both halves, so a flat path can be used on either side of the summit.

## Coming Up With The Solution

### Example 1: a peak on a spur

Let village 1 and village 3 both have height 10, and village 2 height 90, with paths 1-2 and 2-3 of 10 metres. The summit is village 2: the walk climbs 10 metres and comes down 10 metres, so the length is 20. With `T = 19` there is no walk over village 2, and no other summit works either, so the answer is `-1`.

**Why this example?** It shows that the summit is the point where the walk turns, and that the two halves are priced separately.

### Brute force

Take every village as the summit and search downhill from it to villages 1 and n. That is 20000 searches over 30000 paths, hundreds of millions of steps.

### Optimal

Cut the walk at its summit `x`. The first half climbs from village 1 to `x`. The second half, read backwards, climbs from village n to `x`. So run one search from village 1 and one from village n, both allowed to step only to a village that is not lower. Then for every `x` the shortest walk is the sum of the two distances. Keep the highest `x` whose sum is at most `T`, and the smallest sum for that height.

## Writing The Solution

Read the input, call `bestView`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:highest-viewpoint-climb-then-o-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: using ordinary shortest distances without the height rule. The walk then goes up and down many times.

**A walk that must turn around once is two one-way searches that meet at the turning point.**
