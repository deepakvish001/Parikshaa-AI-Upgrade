## Problem

**Give the second station from the top at every position that has two or more.**

```text
Input         Output
6             5
1 2 3 4 5 6
```

Station 1 is first at position 0. Stations 5 and 6 are two rows lower at position 0, and 5 is met first, so 5 is the answer.

## Understand The Problem

- A position is the number of right steps minus left steps.
- Only the second station is wanted, not the first or the last.
- West positions come first in the output.

> **Note:** A row by row walk meets stations exactly in the rank order given in the statement.

## Coming Up With The Solution

### Example 1: a bend that comes back

Take `4 2 7 -1 9`. Station 4 is at 0, station 2 at -1, station 7 at 1. Station 9 is the right line of 2, so it is at 0 and lower than 4. Position 0 has a second station, 9. The other positions have one. The answer is 9.

**Why this example?** It shows that the second station can come from deep in the left side.

### Brute force

For every position, walk the whole tree, keep the stations there, sort them by row and take the second one. It is quadratic on a long slanting line.

### Optimal

Put the junction in a queue with position 0. Take stations out in order. For each, add one to the count of its position, and if the count is now 2, save its number. Push the left child with position minus 1 and the right child with position plus 1. Finally read the saved numbers from west to east.

## Writing The Solution

Read the input, call `secondStations`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:second-station-seen-from-above-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using a depth first walk. It may reach a deep station before a higher one of the same position.

**When rank means higher first, walk the tree row by row.**
