## Problem

**For each list, add up the distance from every listed pole to its nearest other listed pole.**

```text
Input       Output
6 2         19
1 1 2 2 3   16
4 3 2 6 5
3 3 4 6
3 2 4 6
```

In list one the three nearest distances are 5 for pole 3, 9 for pole 4 and 5 for pole 6. In list two they are 2, 2 and 12.

## Understand The Problem

- The network is a tree and never changes.
- A list has at least two different poles.
- Lines shared by two cables are counted for each cable.

> **Note:** The sum of the list sizes is small, so the work for a list must depend on `k`, not on `n`.

## Coming Up With The Solution

### Example 1: a junction outside the list

Pole 1 has three lines of 4, 1 and 2 metres, and the three far poles are listed. The pole with the 1 m line is nearest to the others: 5 m from the first and 3 m from the third. So the total is 5 + 3 + 3 = 11.

**Why this example?** All partners meet at a pole that is not in the list, so that junction must be kept.

### Brute force

Start a walk from every listed pole over the whole network. With 40000 listed poles that is 1.6 billion steps.

### Optimal

Number the poles in depth-first order. Sort the list by this number and add the meeting pole of each neighbouring pair. There are at most 2k - 1 poles, and the parent of each is the meeting pole of it and the one before it. The length of a small-tree edge is the difference of the distances from pole 1. Keep at every pole its two nearest listed poles, which must be different poles. Pass them upwards, then downwards. A listed pole has itself first, so its partner is the second.

## Writing The Solution

Read the input, call `backupCable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:backup-cable-to-nearest-listed-run]]

The time complexity is O((n + sum of k) log n) and the extra space is O(n log n).

Common mistake: passing down only the best one. For a child that best is often the child itself.

**Shrink the tree to what the question touches, then remember two answers, not one.**
