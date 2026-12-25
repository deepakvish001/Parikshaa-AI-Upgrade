## Problem

**Turn rounds of three results as often as you like, and find the smallest result table in reading order.**

```text
Input   Output
4       0011
0110    1001
0011    0100
0001    0010
1000
```

Row 1 has two wins, and `0011` is the smallest row with two wins. The round 1, 2, 4 gives it. Then the round 2, 3, 4 makes row 2 `1001`.

## Understand The Problem

- In a round every player wins one game and loses one game.
- After a turn each player still has the same number of wins.
- Earlier characters matter more than later ones.

> **Note:** The upper half of the table decides everything, because `(j, i)` is the opposite of `(i, j)`.

## Coming Up With The Solution

### Example 1: a round of four

Let 1 beat 2, 2 beat 3, 3 beat 4 and 4 beat 1. Look at the game of 1 and 3. If 3 beat 1, turn 1, 2, 3 first; now 1 beat 3, and the round 1, 3, 4 can be turned. The game of 1 and 3 turned twice, and the four outer games turned once.

**Why this example?** It shows how a chord splits a long round into triangles.

### Brute force

Visit all tables that tricks can reach. Already 10 players can have millions of tables.

### Optimal

The chord trick turns any round, and two tables with equal win counts differ only by rounds. So every table with the same counts is reachable. Now go in reading order. For a `1` at `(i, j)`, search from `j` along wins among later players to someone after `j` who beat `i`. If found, turn the round; the character becomes 0. If not, it is 1 in every table with this beginning.

## Writing The Solution

Read the input, call `smallestTable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chess-table-turn-three-results-run]]

The time complexity is O(n⁴) in the worst case, with a very small constant and the extra space is O(n²).

Common mistake: looking only for one triangle. The next `0` may need a longer round.

**Learn the full set you can reach first, and then the greedy choice is free.**
