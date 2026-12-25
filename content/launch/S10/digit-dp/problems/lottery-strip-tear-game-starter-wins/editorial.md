## Problem

**Count the tickets in the range on which the first player ends with a higher score.**

```text
Input       Output
1008 1012   4
```

On 1008 Meera can take the 8 first and stays ahead. On 1010 the best both can do is a tie.

## Understand The Problem

- Squares come off the right end only.
- A player takes one or two squares.
- Winning means a strictly positive score difference.

> **Note:** Solving each ticket is easy. The number of tickets is the problem.

## Coming Up With The Solution

### Example 1: values from the left

Take the ticket 253. With only `2` left the value is 2. With `25` the player takes both: 7. With `253` the player takes 3 and gets 3 − 7 = −4, or takes 53 and gets 8 − 2 = 6. So the value is 6 and the first player wins.

**Why this example?** Each new value uses only the two values before it and two digits.

### Brute force

Play the game for every ticket. With up to 10^18 tickets this cannot finish.

### Optimal

Let V(i) be the best difference with the first i digits left. Then V(i) = max(d(i) − V(i−1), d(i) + d(i−1) − V(i−2)), which is d(i) − min(V(i−1), V(i−2) − d(i−1)). So the pair (V(i), V(i−1) − d(i)) is all that the next digit needs. These numbers stay small, so there are few states. Run a digit DP over the bound with this state, starting a ticket at its first nonzero digit. Count tickets up to R with V > 0, then subtract the count up to L − 1.

## Writing The Solution

Read the input, call `countStarterWins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-strip-tear-game-starte-run]]

The time complexity is O(len · S · 10) and the extra space is O(S).

Common mistake: counting a tie as a win, or counting up to L instead of L − 1.

**A game solved by a small DP can itself become the state of a digit DP.**
