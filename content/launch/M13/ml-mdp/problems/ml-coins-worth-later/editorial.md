## Problem

**For every turn, add its coins and all later coins of the same game, each made smaller by how many turns away it is.**

```text
Input        Output
2            4.000000 4.000000 0.000000 0.000000 6.000000
5 0.5000     7.000000 2.000000 4.000000
2 4 0 -3 6
0 0 1 0 0
3 1.0000
5 -2 4
0 0 1
```

Turn 1 has 2 coins now and 4 coins one turn later at half worth, so 4. Turn 3 closes the game with 0 coins, and the turns after it belong to another game.

## Understand The Problem

- `ends` marks the last turn itself, so its coins still belong to the game.
- An open game at the end of the log is counted as far as it is written.
- The coins are whole numbers but the worths have fractions, so the answer needs its own float array.

> **Note:** `gamma` near 0 makes a short-sighted player, `gamma` near 1 one who waits. This sum is what every later method in the chapter tries to make large.

## Coming Up With The Solution

### Example 1: a game of three turns

Coins 10, 0, 20 with `gamma` 0.1. The last turn is worth 20. The middle one is worth 0 + 0.1 × 20 = 2. The first is worth 10 + 0.1 × 2 = 10.2.

**Why this example?** The first turn needs only the 2 of its neighbour, not the coins behind it.

### Brute force

From every turn walk to the end of its game and add. One game of 20,000 turns needs about 200 million additions.

### Optimal

Take `gamma` out of all terms but the first: what is left is exactly the worth of the next turn. So go from the last turn to the first and carry one number. At a turn that closes a game, set it to 0 first. Each turn costs one multiplication and one addition.

## Writing The Solution

Read the input, call `worth_now`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Setting the carried number to 0 after the closing turn was added. Then that turn is cut off from its own game.

**Walk backwards, carry the worth of the next turn, and drop it where a game closes.**
