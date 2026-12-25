## Problem

**Give every hub a shift so that each route has one day and one night end, with as few night hubs as possible.**

```text
Input   Output
6 4     2
1 2
1 3
1 4
5 6
```

Hub 1 is on every route of its group, so it alone works at night there. The pair 5 and 6 needs one night hub. The total is 2.

## Understand The Problem

- Each route needs two different shifts at its ends.
- A hub with no route can always work by day.
- `-1` means some loop has an odd number of routes.

> **Note:** The groups do not touch each other, so each one is decided alone.

## Coming Up With The Solution

### Example 1: a line of five hubs

Take the line 1-2-3-4-5. Start hub 1 with side 0. Then 2 gets 1, 3 gets 0, 4 gets 1 and 5 gets 0. Side 0 has 3 hubs and side 1 has 2 hubs, so 2 night hubs are enough.

**Why this example?** The two sides have different sizes, so you have to choose which side works at night.

### Brute force

Try all ways of giving `n` shifts, `2^n` of them. Even 40 hubs are too many.

### Optimal

In a connected group, the shift of one hub fixes every other shift, because neighbours must differ. So walk each group, giving opposite sides along routes. If a route joins two hubs of the same side, the group has a loop of odd length and the answer is `-1`. Otherwise either side can be the night side, so add the smaller one. Do this for every group on its own.

## Writing The Solution

Read the input, call `fewestNightHubs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-night-shift-courier-hub-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: adding up the two sides over all groups and taking the smaller total at the end. Each group can choose separately, which is often better.

**Two-colour each component, then pick the smaller colour in each.**
