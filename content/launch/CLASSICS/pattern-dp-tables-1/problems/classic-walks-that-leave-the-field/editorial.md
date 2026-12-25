## Problem

**Count the walks of at most `moves` moves that take the goat out of the field.**

```text
Input       Output
2 3 2 1 1   5
```

The goat is in a corner, so 2 walks leave at once. The other 2 directions reach plots with 1 and 2 ways out, giving 3 more walks.

## Understand The Problem

- A walk ends the moment it is outside, so it is counted once.
- A walk may return to plots it has visited.
- `moves` is a limit: walks of every length from 1 to `moves` count.

> **Note:** Reduce modulo `1000000007` both inside the field and in the answer.

## Coming Up With The Solution

### Example 1: a field with one row

Take 1 row, 2 columns, the goat on the left and 3 moves. From either plot, 3 directions lead out and 1 leads to the other plot. So each move gives 3 exits while exactly 1 walk stays inside. Three moves give 9 walks.

**Why this example?** The goat can walk back and forth. It shows that walks longer than the field still count.

### Brute force

Follow every walk on its own. There are up to 4 choices at each of 200 moves, so this is far too slow.

### Optimal

Two walks that stand on the same plot after the same number of moves have the same future. So keep only their number. Start with 1 on the goat's plot. For each move, make an empty grid and send each plot's number in 4 directions. If the target is inside, add it there. If it is outside, add it to the answer. Then the new grid replaces the old one. The cost is about 2 million small additions. If an interviewer asks for billions of moves on a tiny field, write one move as a matrix and use fast matrix power.

## Writing The Solution

Read the input, call `countEscapes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-walks-that-leave-the-f-run]]

The time complexity is O(moves · rows · cols) and the extra space is O(rows · cols).

Common mistake: updating one grid in place, so a walk makes two moves in one round.

**When many paths reach the same state, keep the count and forget the paths.**
