## Problem

**Find the smallest first amount that makes Ila surely win the diya game.**

```text
Input   Output
5 2     1
1 2
```

With 5 diyas and amounts 1 and 2, taking 1 first forces the cousin into a position where the only amount left is banned.

## Understand The Problem

- The banned amount is only the one taken in the turn just before.
- A player with no allowed move loses, even if diyas remain.
- On the very first turn nothing is banned.

> **Note:** State: diyas left and the amount just taken. Transition: take any other amount that fits. Base case: no move means a loss.

## Coming Up With The Solution

### Example 1: amounts 1 and 3

With amounts 1 and 3 and 4 diyas: taking 1 leaves 3, and the cousin may only take 3, emptying the tray. Taking 3 leaves 1, and the cousin takes 1 and wins. So no first move wins and the answer is 0.

**Why this example?** It shows that the ban can help or hurt, so the usual game answer is wrong.

### Brute force

Try every move and every reply without memory. The tree of games grows exponentially.

### Optimal

A state is (diyas, last amount). For a fixed number of diyas, find which amounts are winning moves: m wins at x if the state (x − m, m) is lost. That state is lost when x − m has no winning move, or its only winning move is m itself, which is now banned. So for every x only the number of winning moves, capped at two, and one of them are needed. This is at most ten steps for each x.

## Writing The Solution

Read the input, call `firstMove`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:diya-game-no-same-take-run]]

The time complexity is O(n · k) and the extra space is O(n).

Common mistake: solving the game with diyas alone, which forgets the ban.

**If only one value is banned, keep the best two options.**
