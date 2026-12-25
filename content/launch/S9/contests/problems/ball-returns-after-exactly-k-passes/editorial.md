## Problem

**Find the fewest swaps so the ball first returns to player 1 after exactly k passes.**

```text
Input             Output
8 7               2
2 1 4 5 3 7 6 8
```

Player 1's circle has 2 players and k is 7, so D = 5. The two largest other circles have 3 and 2 players, which is exactly 5.

## Understand The Problem

- The passes split the players into circles, and the ball goes round player 1's circle.
- Swapping two players of different circles joins the circles. Swapping two of one circle splits it, into any two lengths you like.
- You need player 1's circle to have exactly k players.

> **Note:** Joining never needs a particular place: the next split can cut the joined circle anywhere.

## Coming Up With The Solution

### Example 1: when one extra swap is needed

Take circle sizes 1 (player 1), 4 and 4, with k = 4. D = 3. One circle of 4 covers it but is not exactly 3, so join it and cut: 2 swaps.

**Why this example?** It shows that reaching at least D is not the same as reaching exactly D.

### Brute force

Search all orders of passes, one swap at a time. There are n! of them, so this works only for a handful of players.

### Optimal

If player 1's circle has more than k players, one swap cuts it to k. Else D = k minus its size. Each swap can bring at most one more circle into it, so at least m swaps are needed, where m largest circles reach D. With exactly m swaps no cut is possible, so some m circles must add to exactly D; a knapsack that keeps the fewest circles for each sum checks this, with equal sizes packed in bundles of 1, 2, 4, ... circles. If not, join m circles and cut once: m + 1.

## Writing The Solution

Read the input, call `fewestSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ball-returns-after-exactly-k-p-run]]

The time complexity is O(n · sqrt(n)) and the extra space is O(n).

Common mistake: checking only the m largest circles for an exact fit.

**A swap joins or splits circles; count the joins first, then ask if a cut can be avoided.**
