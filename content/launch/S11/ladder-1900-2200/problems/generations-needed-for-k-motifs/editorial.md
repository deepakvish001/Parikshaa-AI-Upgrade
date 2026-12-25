## Problem

**For each weaver and k, find how many generations below are needed to see k different motifs.**

```text
Input     Output
4 2       1
1 2 1 3   2
1 1 2
1 2
1 3
```

Weaver 1 has motif 1, the next generation adds motif 2 and the one after adds motif 3.

## Understand The Problem

- Generations are counted from the weaver asked about.
- A motif counts once, however many weavers know it.
- `-1` means the whole line knows too few motifs.

> **Note:** All questions are known at the start, so they can be answered in any order.

## Coming Up With The Solution

### Example 1: a motif that appears twice

The founder knows motif A. One student knows B and teaches a weaver who knows C. Another student teaches a weaver who also knows B. Motif B is first seen in generation 1 and C in generation 2, so three motifs need g = 2.

**Why this example?** The deeper copy of B must not move the mark of B downwards.

### Brute force

Go down the generations for every question. On a long chain this is about 9·10^8 steps.

### Optimal

For the line of `v`, a motif matters only through the smallest depth where it occurs. Put one mark at that depth for every motif. Then the answer is the depth of the k-th mark, minus the depth of `v`. A Fenwick tree over depths finds the k-th mark in O(log n). To get these marks for all weavers, keep the data of the biggest student's line and add only the other lines. When a motif shows up higher than before, move its mark. After a chain is done, remove its marks. Each weaver is added O(log n) times.

## Writing The Solution

Read the input, call `generationsNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:generations-needed-for-k-motif-run]]

The time complexity is O(n log² n + q log n) and the extra space is O(n + q).

Common mistake: keeping the depth where a motif was first met in the program instead of the smallest depth.

**For "first time k different things appear", keep one mark per thing at its earliest place and ask for the k-th mark.**
