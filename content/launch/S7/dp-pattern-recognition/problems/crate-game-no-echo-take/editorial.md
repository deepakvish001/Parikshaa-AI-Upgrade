## Problem

**Find the smallest first take that wins, when a player may not repeat the other's last take.**

```text
Input   Output
5 2     1
1 2
```

From 5 crates, taking 1 wins, because the other player has to take 2 and you can then take 1 and leave nothing playable.

## Understand The Problem

- The ban changes with every move, so it is part of the position.
- The player who cannot move loses, even if crates remain.
- Only the first move is free of the ban.

> **Note:** Crates can be left over, for example 1 crate when 1 is banned and it is the only small size.

## Coming Up With The Solution

### Example 1: only size 1 is allowed

With 2 crates, you take 1. One crate remains, but the other player may not take 1, so that player loses. With 3 crates it is the same: you take 1, and the other player cannot move although 2 crates remain.

**Why this example?** It shows that the ban can end a game while crates are still on the boat.

### Brute force

Search every state of crates and banned size. It is correct, but it does m times more work than needed, and without memory it grows exponentially.

### Optimal

Call a take x from r crates winning when the player who then faces r − x crates, with x banned, has no winning take. That is true when r − x has no winning take at all, or exactly one and it is x. So for each r you only need to know whether there are zero, one or more winning takes, and which one if single. Store up to two, filling r from small to large. The answer is the smallest one stored for n.

## Writing The Solution

Read the input, call `firstTake`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crate-game-no-echo-take-run]]

The time complexity is O(n · m) and the extra space is O(n).

Common mistake: solving the usual game with only the crate count. The ban can turn a losing position into a winning one.

**When a ban removes one option, the best two options are all you need to keep.**
