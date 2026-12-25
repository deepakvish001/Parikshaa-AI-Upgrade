## Problem

**Find the expected prize of the best keep-or-draw-again strategy with at most k draws.**

```text
Input   Output
3 2     6.3333333333
2 4 9
```

With one draw the value is the average 5. With two draws you keep the first card only if it beats 5, which gives 19/3.

## Understand The Problem

- A thrown card goes back in the box.
- The last card must be kept.
- With more draws left you can be more choosy.

> **Note:** Think from the end: the value of t draws is built from the value of t - 1 draws.

## Coming Up With The Solution

### Example 1: a small jackpot box

Cards 0 and 8, three draws. One draw is worth 4. Two draws: (4 + 8) / 2 = 6. Three draws: (6 + 8) / 2 = 7.

**Why this example?** The threshold rises each time, and the gap to the best card halves.

### Brute force

Repeat E = average of max(card, E) k times. With k = 10^12 this never finishes.

### Optimal

Sort the cards. E never falls. While exactly c cards are at most E, one step is E' = (c·E + S) / n, where S is the sum of the other cards. This goes to F = S / (n - c), and after t steps F - E shrinks by (c/n)^t. A logarithm gives the t at which E reaches the next card. There are at most n such jumps.

## Writing The Solution

Read the input, call `bestPrize`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scratch-card-keep-or-throw-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: stopping after some fixed number of steps because the value looks settled.

**A repeated linear step can be jumped with a power, segment by segment.**
