## Problem

**For each opening, say who wins under perfect play and how long the duel lasts.**

```text
Input   Output
2 4 4   LOSE 1
aa      WIN 4
aba     LOSE 3
abb     WIN 2
bbb
ab
b
bb
a
```

`ab` has no safe note, so it loses in 1. `a` can move to it and wins in 2. `bb` is forced to sing `a` and loses in 3, so `b` wins in 4.

## Understand The Problem

- The loser is the player who completes a banned phrase.
- A winner hurries and a loser delays, so both numbers are fixed.
- A duel that neither can force to end is `FOREVER`.

> **Note:** Only the matcher state of the tune matters for the future.

## Coming Up With The Solution

### Example 1: a choice that saves the game

With letters `a`, `b` and the single phrase `aa`, after `a` the next player sings `b`. Then either letter is safe, and singing `b` forever is possible for both, so the result is `FOREVER`.

**Why this example?** One safe loop is enough for a player to never lose, even if other moves are dangerous.

### Brute force

Settle states round by round: in round d, find those that end in exactly d notes. A long forced line needs as many rounds as states.

### Optimal

Build the automaton and drop states that hold a phrase. Count each state's safe moves. States with none are `LOSE 1`. Process settled states in the order they were settled. A state with a move into a losing state wins, one note later than that state. A winning successor only lowers the count of moves still open; when it reaches zero the state loses, one note after the last and slowest of them. Since states are settled in growing order of turns, the first losing successor is the fastest win and the last winning successor is the longest defence. States never settled are `FOREVER`.

## Writing The Solution

Read the input, call `gameResults`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-singers-unsung-phrases-due-run]]

The time complexity is O(k · L + Q), L and Q are the total lengths of the phrases and openings and the extra space is O(k · L).

Common mistake: solving it with a depth-first search that calls a state on the stack a loss. Cycles make such results wrong.

**Games with cycles are solved backwards from the finished positions.**
