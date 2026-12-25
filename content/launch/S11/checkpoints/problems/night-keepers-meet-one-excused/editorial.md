## Problem

**For each range of keepers, excuse one and choose a spot so that the longest walk is as short as possible.**

```text
Input     Output
6 4 4     2
1 2       0
2 3       2
3 4       1
4 5
3 6
1 5 6 2
1 3
1 2
1 4
2 4
```

Spots 1, 5 and 6 have distances 4, 3 and 3. Excusing spot 1 or spot 5 leaves a distance of 3, and half of 3 rounded up is 2.

## Understand The Problem

- The paths form a tree.
- Keepers, not spots, are excused: two keepers may share a spot.
- The meeting spot may be any spot, not only a post.

> **Note:** On a tree the best spot lies in the middle of the farthest pair, so only that distance matters.

## Coming Up With The Solution

### Example 1: a straight line of seven spots

Keepers wait at spots 1, 7, 2 and 3. The farthest pair is 1 and 7, distance 6. Excusing spot 1 leaves 2 to 7, distance 5. Excusing spot 7 leaves 1 to 3, distance 2. The second choice wins and the answer is 1.

**Why this example?** The two ends give very different results, so both must be tried.

### Brute force

Try every excused keeper and every spot for every meeting. It multiplies the number of meetings, keepers and spots and is hopeless for 20000 of each.

### Optimal

The longest walk to the best spot is the diameter of the called keepers divided by 2, rounded up. Excusing a keeper who is not an end of a chosen farthest pair keeps that pair, so only its two ends are candidates. The farthest pair of a union has its ends among the ends of the parts, even when the parts overlap, so a sparse table answers any block with a few distance queries. For each end, join the block before it with the block after it.

## Writing The Solution

Read the input, call `meetingTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-keepers-meet-one-excused-run]]

The time complexity is O((n + m) log n + q) and the extra space is O((n + m) log n).

Common mistake: Trying only one end of the farthest pair, or rounding the half down.

**To remove one item from a range, only the items that define the answer are worth removing.**
