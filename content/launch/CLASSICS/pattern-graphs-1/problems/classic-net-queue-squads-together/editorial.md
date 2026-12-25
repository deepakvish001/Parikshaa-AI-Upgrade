## Problem

**Put the players in one queue that keeps each squad together and every rule.**

```text
Input       Output
5 2 4       1 4 2 5 3
0 2 1 2 1
1 4
4 2
2 5
5 3
```

The rules say 1, then 4, then 2, then 5, then 3. Squad 2 (players 4 and 2) and squad 1 (players 5 and 3) each stand together in this chain.

## Understand The Problem

- A squad is one block in the queue.
- A player of squad 0 is free to stand anywhere outside the blocks.
- A rule may be inside one squad or between two squads.

> **Note:** Rules can have no loop between players and still be impossible, because blocks may wait for each other.

## Coming Up With The Solution

### Example 1: two squads waiting for each other

Squad 1 is players 1 and 3, squad 2 is players 2 and 4, with rules `1 2` and `4 3`. The players have no loop. But rule `1 2` puts block 1 first and rule `4 3` puts block 2 first. So the answer is -1.

**Why this example?** Sorting the players alone would accept this and then fail to keep the squads together.

### Brute force

Try every order and check both conditions. With 30000 players the number of orders is far beyond any computer.

### Optimal

The queue is an order of blocks, and inside each block an order of its players. A rule between two blocks only tells the order of blocks. A rule inside a block only tells the order inside it. So give each player without a squad a new block, run one topological sort on blocks and one on players with inside rules, and write each block's players in their sorted order. If either sort leaves something out, print -1.

## Writing The Solution

Read the input, call `orderPlayers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-net-queue-squads-toget-run]]

The time complexity is O(n + m + k) and the extra space is O(n + m + k).

Common mistake: putting all players of squad 0 in one block, which forces them to stand together and can report -1 for no reason.

**When groups must stay together, sort the groups and then the members, as two separate problems.**
