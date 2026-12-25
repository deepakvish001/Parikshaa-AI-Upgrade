## Problem

**Find how many full games the coins buy and how many coins remain.**

```text
Input   Output
44 7    Games: 6
        Coins left: 2
```

A game costs 7 coins and the child has 44. Six games cost 42. A seventh would need 49, so 2 coins remain.

## Understand The Problem

- The first number is the coins in hand.
- The second is the price of one game.
- A part of a game cannot be bought.

> **Note:** The division must give a whole number, not a decimal.

## Coming Up With The Solution

### Example 1: a small pocket

Say the input is `23 6`. Three games cost 18 coins. A fourth game would need 24, which is more than 23. So there are 3 games and 5 coins remain.

**Why this example?** There is a remainder, so both lines carry useful numbers.

### Brute force

Keep paying for one game while the coins are enough, and count the games. With at most 500 coins this is fast, but division gets the count in one step.

### Optimal

The number of full games is the whole-number division of coins by price. In Python use `//`. In C, C++ and Java, dividing one integer by another already drops the fraction. In JavaScript use `Math.floor`. The coins left are `coins - games * price`. Print the two values on separate lines.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:arcade-games-from-coins-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: using `/` in Python or JavaScript, which gives a decimal number of games.

**Full groups come from whole-number division.**
