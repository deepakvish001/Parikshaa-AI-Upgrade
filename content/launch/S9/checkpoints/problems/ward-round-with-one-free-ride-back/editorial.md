## Problem

**Find the fewest corridor walks to visit the listed rooms, with one free return to the desk.**

```text
Input   Output
7 2     6
1 2
2 3
3 4
2 5
5 6
1 7
4 6
```

Five corridors lie on the way to rooms 4 and 6. The longest path among them joins 4 and 6 and has 4 corridors, so the cost is 10 - 4.

## Understand The Problem

- Only corridors between the desk and a listed room are ever needed.
- The cart moves her to room 1 and nowhere else.
- Finishing anywhere means the last way is not walked back.

> **Note:** A corridor that leads to no listed room is never worth walking.

## Coming Up With The Solution

### Example 1: a deep fork

Take the desk, a corridor line 1, 2, 3, and two rooms 4 and 5 hanging from 3, both listed. Four corridors are needed. The longest path has 3 corridors, from the desk to 4, so the cost is 8 - 3 = 5.

**Why this example?** The two rooms share most of their way, so the cart does not help, though they are the two deepest.

### Brute force

Searching over the room, the set of visited rooms and whether the cart is used works only for a few rooms.

### Optimal

Let `E` be the number of needed corridors. Say the walk before the cart ends at `a` and the walk after it ends at `b`. A corridor on just one of the two ways from the desk is walked once. A corridor on both is walked twice, and one on neither is walked twice too. So the cost is `2E - dist(a, b)`. To make it smallest, take the longest path in the needed part. Go from the deepest rooms upward, keep for each room its longest way down, and join two ways at each room.

## Writing The Solution

Read the input, call `fewestWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ward-round-with-one-free-ride-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding the depths of the two deepest rooms, which counts a shared part that saves nothing.

**Ask how often each corridor is walked, then the best ends show themselves.**
