## Problem

**Give each car the booth whose turn it is, and keep the turn right while the row changes.**

```text
Input     Output
9         a
open a    b
open b    c
open c    b
car       c
car
close a
car
car
car
```

`a` and `b` take the first 2 cars, so the turn is at `c`. When `a` closes, `c` moves from place 2 to place 1 and the turn must move with it. The next cars go to `c`, `b` and `c`.

## Understand The Problem

- The turn belongs to a booth, not to a place in the list.
- A new booth never takes the turn from anyone, except in an empty row.
- `wait` is a normal answer: a balancer with no server must say so and not crash.

> **Note:** The turn moves at once after a car, not when the next car comes. A booth that opens between the 2 cars shows the difference.

## Coming Up With The Solution

### Example 1: the turn has just come round

The row is `x y`. Cars go to `x` and `y`, and the turn is back at `x`. Now `z` opens: the row is `x y z`. The next cars go to `x`, `y`, `z`. If the index still stood at 2, past the end, `z` would be served before `x`.

**Why this example?** With a row that never changes, many wrong versions look right. One booth more at the wrong moment shows them.

### Brute force

Let each booth remember the booth after it. This ring needs no index, but to close a booth you must search for the one before it.

### Optimal

Keep the row as a list and the turn as an index. `send` reads the booth and moves the index with `% len`. `close` removes the booth, takes 1 from the index if the booth stood before the turn, and sets the index to 0 if it now points past the end. If the turn's own booth closed, the next one has already slid into its place.

## Writing The Solution

Make one `Booths`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per car, O(n) per open or close and the extra space is O(n).

Common mistake: Changing the list and forgetting the index. Nothing crashes; some server just misses its turn at each deploy, and no alarm tells you.

**Round robin is easy until the list changes, so say first where the turn stands after each change.**
