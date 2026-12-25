## Problem

**Count the first moves that leave the second sorter in a losing position.**

```text
Input         Output
6 3           5
1 2 2 1 5
0 5 3 7 4 9
```

In the first sample the XOR of the remainders at offices 2 and 5 is 1, and five moves bring it to 0.

## Understand The Problem

- `p[i]` is the office above office `i`, and office 1 is the end.
- A move takes 1 to `k` bags one step up.
- A winning move must leave the other player with no way to win.

> **Note:** Bags at odd depth go to even depth in one move, and this is what makes them different.

## Coming Up With The Solution

### Example 1: a short line of offices

Take offices 1, 2, 3 in a line with k = 2, and bags 0, 4, 2. Office 2 is at depth 1, so only it counts: 4 mod 3 is 1. Office 2 can move 1 bag and leave 3. Office 3 must raise office 2 to a multiple of 3 by sending 2 bags, and it has 2. So both moves win.

**Why this example?** It shows a winning move that comes from an office which does not count itself.

### Brute force

Search every position of the game with memory. The number of positions explodes after a few bags.

### Optimal

If a sorter moves t bags from an office at even depth, the other moves the same t bags on from the odd office. So these bags never matter, and the game is the set of odd offices, each a game of taking 1 to k bags with value a mod (k+1). XOR them. If the result is 0 the answer is 0. Otherwise each office has at most one good move size: for an odd office it lowers its own value, and for an even office it raises its parent's value. Check that the office has that many bags.

## Writing The Solution

Read the input, call `winningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mail-bags-up-the-post-offices-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the moves from even offices, or taking the remainder by k instead of k+1.

**In a staircase game only every second step counts, but winning moves can start on any step.**
