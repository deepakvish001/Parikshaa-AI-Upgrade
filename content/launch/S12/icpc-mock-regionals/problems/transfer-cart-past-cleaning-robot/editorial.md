## Problem

**Find the first second the cart can stand on station n without ever meeting the repeating robot.**

```text
Input     Output
3 2 4     3
1 0 0
1 2
2 3
3 2 3 1
```

The cart cannot enter station 2 at second 1, so it uses the bay at station 1. Then two drives bring it to station 3 at second 3.

## Understand The Problem

- The robot's tour is known in full, so nothing is random.
- A bay is the only place where the cart may let a second pass.
- Meeting means the same station, or swapping ends of a lane.

> **Note:** A lane can always be driven again in the other direction, so the cart can lose time even without a bay.

## Coming Up With The Solution

### Example 1: a triangle that costs one extra turn

Stations 1, 2, 3 form a triangle and 3 leads to the target 4, with no bays. If the robot blocks 4 at second 3, the cart drives around the triangle and comes to station 3 again at a later second. That second visit is a new situation, because the robot is elsewhere in its tour.

**Why this example?** It shows that the station alone is not enough to remember what was tried.

### Brute force

Keep the set of stations where the cart may be, and update it every second up to n·L. That is up to 100000 seconds, each going through all lanes, far too slow.

### Optimal

The robot's position depends only on the second mod L. So the pair (station, second mod L) decides everything that can happen later. There are at most 100000 pairs. Run a breadth first search on them: from a state try every neighbour, and the station itself if it has a bay. Reject a move if the robot is there at the new second, or if the two would swap ends of the lane. The first arrival at station n is the earliest.

## Writing The Solution

Read the input, call `fastestCart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:transfer-cart-past-cleaning-ro-run]]

The time complexity is O((n + m) · L) and the extra space is O(n · L).

Common mistake: keeping one visited mark per station. It cuts off later visits that are needed.

**When part of the world repeats, put its phase into the state.**
