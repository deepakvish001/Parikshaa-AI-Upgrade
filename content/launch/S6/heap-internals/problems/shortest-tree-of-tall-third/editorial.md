## Problem

**After every tree, give the height of the shortest tree among the tallest third, rounded up.**

```text
Input              Output
7                  5 9 9 9 11 11 10
5 9 2 12 11 3 10
```

With 1 to 3 trees the group has one tree, the tallest. From 4 trees it has two, and at 7 trees three: 12, 11 and 10, so the last cut-off is 10.

## Understand The Problem

- `k = (t + 2) / 3` rounds one third upwards.
- The group size grows by one after trees 1, 4, 7 and so on.
- Equal heights each take a place.

> **Note:** The rank you need moves as trees arrive, so a single fixed-size heap is not enough on its own.

## Coming Up With The Solution

### Example 1: a short newcomer and then a tall one

Heights 4, 6, 1, 3. The cut-offs for one, two and three trees are 4, 6 and 6, the tallest so far. The fourth tree, 3, makes the group two trees: 6 and 4, so the cut-off drops to 4.

**Why this example?** The cut-off falls without any tall tree arriving, only because the group grew.

### Brute force

Sort all heights after every tree and read position k. With 100000 trees this sorts 100000 times, far beyond the time limit.

### Optimal

Keep the `k` tallest in a min-heap, so its top is the cut-off, and the rest in a max-heap. A newcomer taller than the top goes in and the top comes out to the rest. Then if the group is smaller than `k`, move the tallest of the rest in. At most a few heap steps happen per tree.

## Writing The Solution

Read the input, call `cutOffs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shortest-tree-of-tall-third-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: rounding the third down, or never letting a tall newcomer push out the shortest member.

**To follow a moving rank, keep both sides of the border ready.**
