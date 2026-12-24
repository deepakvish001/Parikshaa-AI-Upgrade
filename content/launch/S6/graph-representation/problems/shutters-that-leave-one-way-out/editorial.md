## Problem

**After every flip, count the rooms with exactly one open shutter.**

```text
Input   Output
4 4     2 2 2 2
1 2
2 3
3 4
2 1
```

Actions 1 to 3 open a line 1-2-3-4, whose two end rooms have one open shutter. Action 4 closes 1-2. Then room 1 has none, room 2 has one and room 4 has one.

## Understand The Problem

- An action flips one shutter, and the order of the two names does not matter.
- Only the two named rooms can change.
- One answer is printed after each action.

> **Note:** You must ask "is this shutter open?" very often. A table with a cell for each pair answers at once.

## Coming Up With The Solution

### Example 1: a short line that loses its middle

Open 1-2, then 2-3. After the first, rooms 1 and 2 have one each: 2. After the second, room 2 has two, and rooms 1 and 3 have one: still 2. Now flip 1-2 again. Room 1 has none, rooms 2 and 3 have one: 2.

**Why this example?** It shows a room leaving the count and coming back into it.

### Brute force

Keep the open shutters in a set and recount all rooms after each action. With 100000 actions and 2000 rooms this is at least 2 * 10^8 steps, plus the set.

### Optimal

Keep the matrix, the count of every room and `lone`. For an action, read the cell to know if this opens or closes. For each of the two rooms: if its count was 1, lower `lone`; change the count; if it is now 1, raise `lone`. Then write `lone`.

## Writing The Solution

Read the input, call `loneRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shutters-that-leave-one-way-ou-run]]

The time complexity is O(n^2 + q) and the extra space is O(n^2).

Common mistake: marking only `[a][b]`, so that the flip `b a` is not recognised.

**When only two nodes change, update the total for those two instead of counting again.**
