## Problem

**Count the first moves that leave the other player in a losing position.**

```text
Input       Output
5 2         2
4 0 1 3 5
```

In sample 1 the lift goes down 2 floors, so floors 2 and 3 are odd floors and their XOR is 2. Floor 3 can drop from 3 to 1, or floor 2 can grow from 1 to 3 with chairs from floor 4. So there are 2 winning moves.

## Understand The Problem

- A wheelchair on floor `i` can still move floor(i / k) times.
- A move may take any number of chairs from one floor, never from two.
- Raising a pile is possible, because chairs arrive from above.

> **Note:** Only the parity of floor(i / k) matters, not the parity of i itself.

## Coming Up With The Solution

### Example 1: one odd floor under one even floor

Take k equal to 1 and floors with 0, 1, 3 chairs. The odd floor 1 has 1 chair, so the XOR is 1. Lowering floor 1 to 0 wins. From floor 2 we would need to raise floor 1 from 1 to 0, which is downwards, so it is not possible. There is 1 winning move.

**Why this example?** The XOR asks for a smaller pile, and only the odd floor itself can give that.

### Brute force

Search every position of the game. The number of positions explodes even for a few chairs.

### Optimal

Call floor(i / k) the height of a chair. If a player moves chairs from an even height, they land on an odd height, and the opponent can move exactly those chairs on again, so nothing changes. So only the piles on odd heights behave like Nim piles, and the player to move wins when their XOR x is not zero. Count moves that make x zero. An odd floor i can be lowered to a[i] XOR x if that is smaller. An even floor i of height 2 or more can raise floor i - k to a[i-k] XOR x, if the needed t is from 1 to a[i]. Each floor gives at most one move.

## Writing The Solution

Read the input, call `winningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wheelchair-game-down-the-lift-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: counting only the lowering moves, as in ordinary Nim.

**In a staircase game, look for the moves your opponent can copy back; they do not count.**
