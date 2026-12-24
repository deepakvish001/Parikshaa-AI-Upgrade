## Problem

**Find the fewest steps to the exit when buttons swap the red and blue doors.**

```text
Input   Output
1 5     5
*S.BE
```

The blue door stands between you and the exit, so you first walk left to the button. Then 4 more steps take you through the open blue door.

## Understand The Problem

- Doors change for everyone at once, not one door at a time.
- A button works each time you step onto it.
- You may walk over a square many times.

> **Note:** The position of the doors is part of where you are.

## Coming Up With The Solution

### Example 1: a button on the way back

Take the row `S.*B.E`. Walking right you step onto the button at step 2, which opens the blue door. Step 3 is the door, step 4 the floor and step 5 the exit.

**Why this example?** Here the button lies on your way, so it helps without any detour.

### Brute force

Sweep over all situations again and again, improving neighbours, until nothing changes. A long winding way needs one sweep for each step.

### Optimal

A situation is the square plus one bit saying whether the doors have swapped an odd number of times. Search these situations with a queue. When you enter a button the bit flips. A red door is passable when the bit is 0 and a blue door when it is 1. The first time the search takes out the exit is the shortest.

## Writing The Solution

Read the input, call `fewestSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:museum-buttons-swap-red-blue-d-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: marking only squares as visited, which forbids returning to a square after a button.

**When the world can change, put the change into the state.**
