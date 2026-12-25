## Problem

**Choose the one smoky room that leaves the most people with no way to the street.**

```text
Input         Output
6 6 2         2 10
4 1 2 3 5 6
1 6
1 2
2 3
3 4
4 2
2 5
2 6
```

Room 2 is the only way from rooms 3, 4 and 5 to the doors in rooms 1 and 6, so its smoke traps 2 + 3 + 5 = 10 people.

## Understand The Problem

- A person is safe if some route reaches any working door, not one fixed door.
- People inside the smoky room are not counted.
- Sums can reach 5 billion, so use 64-bit integers.

> **Note:** Before the drill every room can reach a door.

## Coming Up With The Solution

### Example 1: a door in the middle of a line

Take rooms 1-2-3-4 in a line, one person each, and the only door in room 2. Smoke in room 2 closes that door, so rooms 1, 3 and 4 are trapped: 3 people. Smoke in room 3 traps only room 4: 1 person. So the answer is room 2 with 3.

**Why this example?** It shows that losing a door room also loses its door.

### Brute force

Remove each room in turn and search from all the other doors. That is n searches, about 5 billion steps at the largest size.

### Optimal

Add a new vertex for the street and join it to every door room. Now a person is trapped exactly when removing room x disconnects them from the street vertex. Start a DFS at the street. For a child c of x, if `low[c] >= tin[x]`, nothing in the subtree of c reaches above x, so the whole subtree is cut off. If it is smaller, a back edge saves it, maybe through another door. Add people bottom-up, sum the cut subtrees for each x, and keep the largest, smallest number first.

## Writing The Solution

Read the input, call `worstSmoke`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smoke-room-traps-the-most-crew-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: rooting the DFS at one door and ignoring the other doors.

**Many exits become one exit when you add a single outside vertex.**
