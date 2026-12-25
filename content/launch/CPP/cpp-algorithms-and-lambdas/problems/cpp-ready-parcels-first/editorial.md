## Problem

**How do you put a line into three groups and keep the old order inside each group?**

```text
Input    Output
5        2 3
11 1 0   13 15 11 12 14
12 0 1
13 1 1
14 0 0
15 1 1
```

Parcels 13 and 15 are ready and express, so they lead in that order. Parcel 11 follows, and 12 and 14 stay at the back as they were.

## Understand The Problem

- `express` matters only for parcels that are ready.
- The order inside every group is the old order.
- The two numbers are positions where one group ends.

> **Note:** a parcel that is express but not ready belongs to group 3.

## Coming Up With The Solution

### Example 1: a held express parcel

Take the codes 1, 2, 3, 4 with flags (ready, express) of (0,1), (1,0), (1,1), (0,0). Splitting by `ready` gives 2, 3, then 1, 4, and the iterator points at parcel 1. Splitting only the first two by `express` gives 3, 2. The line is 3, 2, 1, 4.

**Why this example?** parcel 1 is express, yet it must not move in front of the ready ones.

### Brute force

Build three new lists, one pass each, and join them. This is correct and fast, but needs you to copy the answer back into the line.

### Optimal

`stable_partition(first, last, rule)` moves the elements for which the rule is true to the front, keeps the order in both parts, and returns where the second part begins. Call it once with "ready". The returned iterator, call it `held`, marks the end of the ready parcels. Call it again on `begin()` to `held` with "express". The second return value marks the end of group 1. Subtract `begin()` to get the two numbers.

## Writing The Solution

Read the input, call `arrange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `std::partition`, which makes correct groups but may shuffle the parcels inside them, or sorting by swapping neighbours, which is far too slow for 80000 parcels.

**When order matters, partition stably and reuse the iterator it gives back.**
