## Problem

**Find the largest number of different villages on one walk, and how many villages all such walks share.**

```text
Input   Output
6 7     4 3
1 2
2 1
2 3
3 4
2 5
5 4
6 4
```

The group {1,2} weighs 2. After it, village 3 and village 5 both lead to 4, so two walks score 4. They share villages 1, 2 and 4.

## Understand The Problem

- A walk may repeat things, so it can tour a whole strongly connected group.
- A best walk therefore takes every village of each group it enters.
- The second number can be 0 when two best walks have nothing in common.

> **Note:** Being on some best walk is not enough. The question is about all of them.

## Coming Up With The Solution

### Example 1: a group against two single villages

Village 1 leads to 2, 2 to 3, and 3 to 6. Village 1 also leads to the loop 4, 5, which leads to 6. Both ways score 4. On the line from 0 to 4, village 1 covers 0 to 1, village 6 covers 3 to 4, villages 2 and 3 cover 1 to 2 and 2 to 3, and the loop covers 1 to 3. Only 1 and 6 have a stretch to themselves, so the answer is 4 and 2.

**Why this example?** The loop starts together with village 2 but also overlaps village 3, so comparing only equal starts fails.

### Brute force

Explore every pair of current village and seen set. With 50000 villages that is hopeless. Removing each group and measuring again is about 10^9 steps.

### Optimal

Shrink groups to points with weights; the graph becomes acyclic. Let `up` be the heaviest path ending at a point and `down` the heaviest one starting there, both counting the point. The point is on a best walk when `up + down - size` equals the best score. Then it always occupies the stretch from `up - size` to `up`. A best walk's points fill the whole line from 0 to best without gaps. So if another useful point overlaps a stretch, some best walk goes through that one instead. If nothing overlaps, every best walk must use this point. Count coverage with a difference array and prefix sums.

## Writing The Solution

Read the input, call `bestWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:villages-on-every-longest-pilg-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: counting all villages that are on some best walk.

**On heaviest paths a vertex has a fixed time slot; it is unavoidable exactly when nobody shares the slot.**
