## Problem

**Count the groups of three regiments whose patrol areas have at least one common fort.**

```text
Input           Output
7               1
1 1 2 2 3 3
3 1 1 2 4 5 2
```

Fort 1 is patrolled by regiments 1, 2 and 3. Forts 2 and 3 have only two regiments each. So there is one group.

## Understand The Problem

- A patrol area is the smallest connected set with all forts of the regiment.
- It may pass through forts of other regiments.
- A group counts once, even if it shares many forts.

> **Note:** The common part of three connected sets in a tree is connected too, when it is not empty.

## Coming Up With The Solution

### Example 1: a line with nested areas

Take a line of 8 forts with regiments 1 2 3 4 4 1 2 3. The areas are 1-6, 2-7, 3-8 and 4-5. Forts 4 and 5 lie in all four areas. Adding trios over the forts gives 1 + 4 + 4 + 1 = 10. The roads 3-4, 4-5 and 5-6 lie in 3, 4 and 3 areas, so subtract 1 + 4 + 1 = 6. The answer is 4.

**Why this example?** All groups share several forts, so adding over forts alone counts too much.

### Brute force

Mark each area fort by fort and test all groups of three. With 35000 long areas the marking alone takes over a billion steps.

### Optimal

For one group, the shared part has one more fort than roads. So the sum over forts of C(count, 3), minus the same sum over roads, counts each group once. To get the counts, list the forts of a regiment in walk order. Add 1 at each fort. Subtract 1 at the meeting point (lowest common ancestor) of each two neighbours in the list, and 1 at the highest fort of the area. The sum below a fort is then the number of regiments on the road above it. The regiments with their highest fort here come on top.

## Writing The Solution

Read the input, call `meetingTrios`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-regiments-one-shared-for-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: adding the trios over all forts and forgetting that a group with many shared forts comes many times.

**In a tree, forts minus roads turns a connected part into exactly 1.**
