## Problem

**Find the largest difference between two segments that follows from the readings.**

```text
Input    Output
6 4      7
1 2 4
2 3 3
4 5 2
4 6 -1
```

The first group gets heights 0, 4 and 7, so it spans 7. The other group spans only 3, and the two groups cannot be compared.

## Understand The Problem

- A reading is a link between two segments with a signed step on it.
- Two segments can be compared only if a chain of readings joins them.
- Heights are relative: adding the same number to a whole group changes nothing.

> **Note:** A single reading is rarely the answer. A long chain of small steps can add up to much more.

## Coming Up With The Solution

### Example 1: a chain whose start is in the middle

Take readings 1 to 2 with 6 and 1 to 3 with -6. Set segment 1 to 0. Segment 2 is 6 and segment 3 is -6. The group spans 12, though no segment is more than 6 away from the start.

**Why this example?** It shows that both the highest and the lowest height matter, not the distance from where you began.

### Brute force

Pass over all readings again and again, filling in one height from another. A chain of 30000 segments listed backwards needs 30000 passes, about 900 million steps.

### Optimal

Build a two-way list of neighbours, with `+d` in one direction and `-d` in the other. For each segment without a height, set it to 0 and walk its group breadth first. Each new segment gets the height of its neighbour plus the step. Track the lowest and highest height of the group, and keep the largest gap over all groups. Heights can reach about 3·10^13, so use 64-bit numbers. A weighted union-find works as well.

## Writing The Solution

Read the input, call `widestGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:widest-known-mirror-height-gap-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: filling heights in a single pass over the input. Two groups that are joined later then have different zero points.

**Known differences live inside connected groups; in each group only the maximum and minimum matter.**
