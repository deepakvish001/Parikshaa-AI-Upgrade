## Problem

**Find for every square the average of all coins to come, where later turns count less and less.**

```text
Input            Output
1                8.714286 8.571429 0.000000
3 1 2 0.500
0 1 2
0 4 10
0.50 0.50 0.00
```

Square 1 reaches the end with chance 0.75; the lost roll keeps her there, so its own worth appears on both sides.

## Understand The Problem

- A roll past the end keeps her on the square, without coins.
- She is carried once and paid for the square where she ends up.
- The last square is worth 0: no turn starts there.

> **Note:** Finding out how good a fixed way of acting is comes before improving it. Programs that learn to play repeat these two steps.

## Coming Up With The Solution

### Example 1: two squares and the end

One die with one side, keep 0.5, coins 6 on square 1 and 10 at the end. From square 1 the next turn ends the game: worth 10. From square 0 she gets 6 and then stands on square 1: 6 + 0.5 * 10 = 11.

**Why this example?** The far square comes first here. With a snake that order is lost, and all squares must be solved together.

### Brute force

Look one turn further ahead again and again. With keep 0.999 the change shrinks by a thousandth a round, so it takes more than twenty thousand rounds.

### Optimal

Let the table hold the chance to go from each square to each other one. Then the worths equal the average coins plus keep times the table times the worths. Move the unknowns to one side: identity minus keep times table, times the worths, equals the average coins. One linear solve gives all squares, loops included.

## Writing The Solution

Read the input, call `square_worth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3 + n * big) and the extra space is O(n^2).

Common mistake: Forgetting the lost roll. The row then adds up to less than 1 and the squares near the end look poorer than they are.

**One turn ahead gives an equation, all squares together give the answer.**
