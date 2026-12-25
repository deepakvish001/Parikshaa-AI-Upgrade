## Problem

**Plant the tags one by one and report the level of each, with 0 for repeats.**

```text
Input            Output
5                1 2 2 3 0
50 30 70 40 30
```

50 is on level 1, 30 and 70 on level 2, 40 on level 3, and the second 30 is a repeat.

## Understand The Problem

- The order of arrival decides the shape of the plot.
- A new sapling never moves an old one.
- A repeat meets its twin on the way down.

> **Note:** The walk for a tag is exactly the walk that will find it later.

## Coming Up With The Solution

### Example 1: one side only and then the other

Plant 20, 10, 15, 20. 20 is level 1. 10 goes left, level 2. 15 goes left of 20, then right of 10, level 3. The last 20 meets the top at once, so 0.

**Why this example?** It has a turn in the walk and a repeat.

### Brute force

For every new tag, scan all planted tags for the nearest smaller and nearest larger one and take the lower level of the two. That is n^2 work.

### Optimal

Keep a left and a right link for every sapling. Start at the first one with level 1. While the tags differ, choose a side and add 1 to the level. If that side is empty, link the new sapling and stop. If the tags match, the level is 0.

## Writing The Solution

Read the input, call `plantLevels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nursery-sapling-planting-level-run]]

The time complexity is O(n · h), h is the height of the plot and the extra space is O(n).

Common mistake: not checking for the same tag, so a repeat is planted on one side and gets a level.

**Insert is a search that ends at an empty spot.**
