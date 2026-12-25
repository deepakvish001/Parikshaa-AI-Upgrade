## Problem

**Find the largest number of duels in which a home player leads by at least d.**

```text
Input      Output
4 3 2      3
7 3 12 6
9 2 4
```

The pairs (6, 4), (7, 2) and (12, 9) all have a lead of 2 or more, and there are only three visitors, so 3 is the best.

## Understand The Problem

- Each player of either club is used at most once.
- A lead of exactly `d` wins.
- Only the number of wins matters, not who is paired with whom.

> **Note:** A home player who cannot beat the weakest free visitor cannot beat anyone, so he is left out.

## Coming Up With The Solution

### Example 1: two against three

Home players 5 and 9, visitors 8, 3 and 4, with d = 2. Sorted visitors are 3, 4, 8. Player 5 beats 3. Player 9 beats 4. The answer is 2.

**Why this example?** It shows that the small home player should take the small visitor, leaving the next one to the bigger player.

### Brute force

For every possible number of wins, check the strongest home players against the weakest visitors. That is n times m checks in the worst case.

### Optimal

Sort both lists. Go through the home players from the weakest. Keep a pointer to the weakest visitor not yet beaten. If the player leads him by at least `d`, count a win and move the pointer. If not, this player cannot beat anyone, so just go on.

## Writing The Solution

Read the input, call `mostWins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kabaddi-duels-win-by-margin-run]]

The time complexity is O(n log n + m log m) and the extra space is O(n + m).

Common mistake: sending the strongest player against the weakest visitor. It wastes strength that was needed for a harder duel.

**Spend the smallest resource that still does the job.**
