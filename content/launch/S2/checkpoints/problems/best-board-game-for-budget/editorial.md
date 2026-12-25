## Problem

**Choose the game within the budget with the most stars, breaking ties by price and then by place.**

```text
Input   Output
5 500   4
300 3
900 5
450 4
400 4
200 2
```

Game 2 costs 900, more than 500, so it is out. Games 1, 3, 4 and 5 fit. The most stars among them is 4, held by games 3 and 4. Game 4 costs 400, less than 450.

## Understand The Problem

- Each game is a pair of `price` and `stars`.
- A game that costs exactly `budget` is allowed.
- The answer is a place in the list, counted from 1.

> **Note:** The budget is checked before the stars are compared.

## Coming Up With The Solution

### Example 1: three games with one tie

Take a budget of 100 and the games 80 with 3 stars, 70 with 3 stars, and 70 with 3 stars. Game 1 is the first best. Game 2 has equal stars and is cheaper, so it takes over. Game 3 has equal stars and the same price, so nothing changes. The answer is 2.

**Why this example?** It uses both tie rules at once.

### Brute force

Collect all games that fit, sort them by stars from high to low, then price, then number, and take the first. It is correct and simple, but sorting is more work than one choice needs.

### Optimal

Keep `best`, which is -1 at the start. For each game, skip it if it costs more than the budget. Otherwise take it when there is no best yet, or it has more stars, or it has the same stars and a strictly lower price.

## Writing The Solution

Read the input, call `bestGame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-board-game-for-budget-run]]

The time complexity is O(n) and the extra space is O(n) for the records.

Common mistake: using `<=` for the price, which gives the later of two equal games.

**Strict comparisons keep the earlier one on a full tie.**
