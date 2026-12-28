## Problem

**Find the lead under best play in the marble game, and count the finished games that a careful search looks at.**

```text
Input         Output
2             -3 8
3 3 2 0 1 1   -3 5
4 1 7
2 5 3
8 6 9
3 3 2 1 1 1
4 1 7
2 5 3
8 6 9
```

Pushing down to 6 and losing 9 to Neha gives -3, the best Kabir can get. Every other first move can be held to -6.

## Understand The Problem

- The lead belongs to the whole game, so it is carried down from the start.
- A stuck marble ends the game early, and that game is counted too.
- The order of the moves never changes the lead, only the count.

> **Note:** Strong game programs depend on a good order. With the best move first, about the square root of all endings is enough, so the same time buys twice the depth.

## Coming Up With The Solution

### Example 1: two moves with two replies each

Kabir's first move allows leads 4 and 6, so it is worth 4 and `low` becomes 4. In his second move Neha's first reply gives 3. Now `high` is 3, not above 4, and her second reply is skipped: 3 games were looked at.

**Why this example?** Whatever the hidden reply is, Neha can already push that move down to 3, and Kabir will not choose it.

### Brute force

Look at every ending. From the middle of a 6 by 6 board there are 8,302 of them after 11 moves, the number grows many times over with a few more moves, and the count of a careful search is still unknown.

### Optimal

Write one recursive function with the place, the moves left, the lead so far, the mover, `low` and `high`. At an end count one and return the lead. Otherwise try the free neighbours in order and hand both limits down. After each result raise `low` or lower `high`, and stop when they meet. For the greedy order sort by falling toffees with a stable sort, so equal cells keep their order.

## Writing The Solution

Read the input, call `careful_search`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(3^m) at worst, about its square root with a good order and the extra space is O(R * C + m).

Common mistake: Passing down only the limit that has just changed. Then a promise from two turns above is lost, the lead is still right, and the count is too large.

**You need not know how bad a move is, only that it is not better than one you have.**
