## Problem

**Find the shortest walk from room 1 to room n that sees at least `k` kinds of art.**

```text
Input   Output
3 2 1   3
0 5 0
1 2
1 3
```

Room 2 has the only art and lies off the way to the exit. Meena enters it, comes back and leaves through room 3, using 3 doors.

## Understand The Problem

- A kind counts once, however many rooms show it.
- Which `k` kinds she sees does not matter.
- Reaching room n early does not end the walk.

> **Note:** The same room with a bigger set of kinds is a new situation, so going back can be right.

## Coming Up With The Solution

### Example 1: two side rooms off one hall

The hall is room 1, side rooms 2 and 3 show kinds 1 and 2, and the exit is room 4. With `k = 2` she walks 1, 2, 1, 3, 1, 4. That is 5 doors.

**Why this example?** The hall is used three times, each time with a different set.

### Brute force

Keep a best length for every room and set, and pass over all doors until nothing changes. A line of 2000 rooms needs 2000 passes, over a billion steps.

### Optimal

Write the kinds seen as 8 bits. A state is a room and this number, and walking a door gives the state of the next room with its bit added. All moves cost 1, so breadth-first search from room 1 reaches states in order of doors. The first state at room n with at least `k` bits set is the answer.

## Writing The Solution

Read the input, call `fewestDoors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:art-kinds-before-the-exit-run]]

The time complexity is O(2^8 · (n + m)) and the extra space is O(2^8 · n + m).

Common mistake: marking a room as visited. Then she can never come back from a side room with what she saw.

**When what you carry changes what a place means, carry it in the state.**
