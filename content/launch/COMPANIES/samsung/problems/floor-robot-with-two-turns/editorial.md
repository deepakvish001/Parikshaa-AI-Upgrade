## Problem

**Find the cell, the direction and the number of turns of the robot after `t` seconds.**

```text
Input   Output
2 3 5   1 3 N 3
S.*
...
```

The robot moves twice east onto the pad, so the switch now shows left. It then turns at walls and edges, and each turn flips the switch again.

## Understand The Problem

- The switch changes in two ways: after a turn and on entering a pad.
- A turn takes a whole second and the robot stays in its cell.
- `t` can be 0, then nothing happens.

> **Note:** The future depends only on the cell, the direction and the switch. The number of turns so far does not change what happens next.

## Coming Up With The Solution

### Example 1: a small floor with a repeating route

Take one free cell with walls around it and `t = 5`. The robot turns right to south, left to east, right to south, left to east, right to south. After 5 seconds it faces south with 5 turns. The state repeats every 2 seconds.

**Why this example?** It shows the smallest cycle and how turns add up round after round.

### Brute force

The first idea is to play every second, but `t` goes up to 10^18, so it never ends. A slower correct way is jump doubling: for every state note where it is after 1 second and how many turns it made. Join two such jumps to get 2 seconds, then 4, 8 and so on, and apply the jumps that match the bits of `t`. This takes O(R · C · log t) time.

### Optimal

There are at most `R·C·8` states, about 320000. Simulate and store for each state the second it was first seen, and for each second the turns made. When a state repeats, the part from its first second is a cycle. Take `t` minus that first second, divide by the cycle length, add the turns of the full rounds, and read the remaining seconds from the history.

## Writing The Solution

Read the input, call `robotReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:floor-robot-with-two-turns-run]]

The time complexity is O(R · C) and the extra space is O(R · C).

Common mistake: leaving the switch out of the state, or thinking the cycle starts at second 0. Often a few seconds happen only once.

**Find what the full state is, and a huge number of steps becomes a small cycle.**
