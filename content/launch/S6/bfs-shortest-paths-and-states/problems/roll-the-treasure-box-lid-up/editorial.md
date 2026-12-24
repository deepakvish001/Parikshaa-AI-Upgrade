## Problem

**Roll the box from `S` to `T` in the fewest rolls, ending with the lid on top and never letting it face the floor.**

```text
Input   Output
2 2     3
ST
..
```

Going right once ends on T with the lid on a side. The three rolls down, right, up keep the lid away from the floor and bring it on top over T.

## Understand The Problem

- The box must end with the lid on top, not only reach T.
- A lid on a side perpendicular to the roll does not move.
- Squares may be used again with another lid side.

> **Note:** The straight shortest path is often not allowed, so the box has to turn around.

## Coming Up With The Solution

### Example 1: one row is not enough

On a floor of 2 rows and 3 columns, roll right: the lid faces right. Roll down: it still faces right. Roll left: it comes back on top. Now the box sits one row below the start, with the lid up.

**Why this example?** It shows the three kinds of roll: onto a side, keeping the side, and back to the top.

### Brute force

Sweep all states again and again until no count drops. A floor of 40000 squares needs hundreds of sweeps.

### Optimal

A state is the square and the lid side: up, north, east, south or west. A roll in direction d sends a top lid to side d, forbids a lid on side d, raises a lid on the opposite side to the top, and keeps the others. All rolls cost 1, so breadth-first search gives the fewest.

## Writing The Solution

Read the input, call `fewestRolls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:roll-the-treasure-box-lid-up-run]]

The time complexity is O(r · c) and the extra space is O(r · c).

Common mistake: accepting T with the lid on a side, or keeping one visited flag per square.

**Turning objects add their orientation to the state.**
