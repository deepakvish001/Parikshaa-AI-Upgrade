## Problem

**What scores does the player end with when it learns from the moves it really makes?**

```text
Input         Output
1             1.000000 0.000000
3 2 0 6       2.000000 0.000000
0.5 0.5 0.2   0.000000 3.000000
1 2           2
2 0
-1 -1
1 0
2 0
10 4
0.9 0.55
0.6 0.15
0.1 0.8
0.7 0.35
0.1 0.3
0.4 0.95
0.8 0.6
```

Two games end. The best move on stone 2 gives 10 points, but the player once tried the other one, liked its 4 points and never looked again.

## Understand The Problem

- One choice belongs to one move, so choice `k` is always row `k`.
- The next move is chosen with the table before the learning of this turn.
- A move may lead back to the same stone; then the learning changes the row that was just used for a choice.

> **Note:** Because tries are part of the target, a stone where a try is dangerous gets a lower score. The player learns the value of playing the way it really plays, mistakes included.

## Coming Up With The Solution

### Example 1: one stone, alpha 0.5, gamma 0.5, eps 0

Move 0 stays and costs 10, move 1 ends the game for 5. The player chooses move 0, and then move 0 again while the table is still zero. The score of move 0 becomes -5. Now it must really make move 0 once more, although move 1 looks better: its next choice is move 1, the target is -10 and the score becomes -7.5.

**Why this example?** Choosing again after the learning would have skipped the second bad move.

### Brute force

Follow the four rules with a dictionary of scores. There is nothing to speed up; the order of the steps is the whole problem.

### Optimal

Carry the stone and its chosen move through the loop. If the game goes on, choose with row `k + 1`, learn from the score of that choice, and keep it. If the game ended, learn from the points alone, then choose on `start` with row `k + 1`.

## Writing The Solution

Read the input, call `learn_by_playing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n A) and the extra space is O(S A).

Common mistake: Using the best score of the next stone. That learns about a player who never tries anything, which is not the one playing.

**Choose, learn, then do what you chose.**
