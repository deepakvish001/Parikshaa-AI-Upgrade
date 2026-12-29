## Problem

**Seat a group of any size with one rule in place of five special cases.**

```text
Input        Output
6            1 1 5
hall 2 6 4   1 6 6
seat 5       2 1 4
seat 1       -
seat 4       0 0
seat 2
free
```

The size 5 had no case of its own in a row of 6. With one rule it gets the seats 1 to 5, and the other groups fill what is left.

## Understand The Problem

- All five old cases look for the same thing: free seats side by side.
- A group as large as a row is not special. It is a place that begins at seat 1.
- The caller may change the lists it gave or got.

> **Note:** A special case is worth its lines only when its answer is truly different.

## Coming Up With The Solution

### Example 1: a row of 7 in which seat 3 is taken, and a group of 4

Along the row the count goes 1, 2, then 0 at the taken seat, then 1, 2, 3, 4. At seat 7 it reaches 4, so the group sits on the seats 4 to 7. A group of 5 would reach the end with 4 and go to the next row.

**Why this example?** It has a gap, a count that starts again, and a place at the very end.

### Brute force

Copy the loop once more for each size. With rows of 40 seats that makes 40 blocks, each with its own chance of a wrong index.

### Optimal

Keep a list of free or taken for each row. Walk along it with one count that goes back to 0 at a taken seat and at each new row. When it equals `size`, take the seats and return. Nothing is taken before the place is sure, so a failed search leaves no trace. This shape is right because the size is only a number that is compared. The class copies `lengths` and makes a new list for each `freeSeats`, so nobody outside can change its rows.

```text
  SeatFinder
  -------------------------------------------
  rows      one list of free / taken for each row
  -------------------------------------------
  seat(size)            -> [row, first, last] or []
  giveBack(row, seat)   -> true / false
  freeSeats()           -> a new list each time
```

## Writing The Solution

Make one `SeatFinder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) for a group and the extra space is O(s).

Common mistake: Marking seats as taken while still looking. When the group does not fit, half of the row stays taken and nobody sits there.

**When the cases look alike, look for the value that makes them one.**
