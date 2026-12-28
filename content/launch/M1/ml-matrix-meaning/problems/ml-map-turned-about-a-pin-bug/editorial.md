## Problem

**Put the four moves of the program in the right order, so that the map is stretched and then turned about its pin.**

```text
Input        Output
1            2.000000 1.000000
3            2.000000 3.000000
2 1 2 1 90   -1.000000 1.000000
2 1
3 1
2 4
```

The place under the pin stays at (2, 1). In the broken program it goes to (-2, 2).

## Understand The Problem

- The pin is the one place that no stretch and no turn may move.
- The stretch goes along the map's own x and y, so it comes before the turn.
- Places are rows here, so the table that turns them stands on the right and is turned over.

> **Note:** The note of the office was enough to find both faults. A test with a pin at (0, 0) and no stretch finds neither.

## Coming Up With The Solution

### Example 1: one street corner

Pin (1, 0), stretch 3 and 1, turn 90 degrees, place (2, 0). Minus the pin: (1, 0). Stretched: (3, 0). Turned: (0, 3). Plus the pin: (1, 3).

**Why this example?** Each of the four moves changes the numbers, so a wrong order shows at once.

### Brute force

Write one formula for x and one for y and use it place by place. It is right, but the loop is slow in Python and the four moves are hidden.

### Optimal

Take the pin away, multiply by the stretch, turn, add the pin. The broken program adds the pin back at once, which undoes the first move, and stretches last. All the work is on whole arrays.

## Writing The Solution

Read the input, call `turn_about_pin`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Repairing only the pin. With equal stretches everything then looks right, because an equal stretch and a turn may change places.

**Move the centre home, do the work there, and move it back.**
