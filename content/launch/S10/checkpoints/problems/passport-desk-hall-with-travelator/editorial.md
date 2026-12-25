## Problem

**Choose the desk hall and one free corridor so that hall cost plus all walking is smallest.**

```text
Input      Output
4          11 2
5 1 1 1
20 0 0 0
1 2 2
2 3 10
2 4 1
```

Hall 2 has walks of 21. Corridor 1-2 has 5 passengers behind it and saves 10, so the total is 11.

## Understand The Problem

- Every passenger walks to the same hall.
- The travelator is on exactly one corridor, and you choose it.
- The rent of the desk's hall is added once.

> **Note:** The travelator saves `w` times the number of passengers on the side away from the desk.

## Coming Up With The Solution

### Example 1: a long corridor far away

Halls form a line 1-2-3-4 with 50 passengers at each end. The corridor 3-4 takes 1000 seconds. With the desk in hall 1, the travelator goes there and saves 50000, although it does not touch the desk.

**Why this example?** The best corridor can be anywhere, not only next to the desk.

### Brute force

Try every hall and every corridor and add up all walks. That is about `n^3` steps.

### Optimal

Root the tree at hall 1 and count passengers in each subtree. Moving the desk to a child changes the walking sum by `w × (P - 2 × sub)`. For savings, keep for each hall the best corridor below it. From above, a child gets the best of: its own corridor to the parent, what the parent got from above, and the best sibling branch. Keeping the top two branches gives the sibling in O(1). Then test every hall.

## Writing The Solution

Read the input, call `bestDesk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:passport-desk-hall-with-travel-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: picking the hall first and the travelator later. The cheapest pair can use a different hall.

**For every root, take what comes from below and pass down what comes from above.**
