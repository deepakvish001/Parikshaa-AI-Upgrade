## Problem

**Run the remainder test on every pair and report the earliest pair with the most rounds.**

```text
Input    Output
3        2 5
18 12
13 8
100 10
```

The pair (13, 8) goes to (8, 5), (5, 3), (3, 2), (2, 1) and (1, 0), which is 5 rounds. The pair (18, 12) needs 2 and (100, 10) needs 1.

## Understand The Problem

- One round replaces the larger number by one remainder.
- The order inside a pair does not change its rounds.
- On a tie, the pair that came first wins.

> **Note:** The last number that is not 0 is the greatest common divisor of the pair, so this test is Euclid's algorithm.

## Coming Up With The Solution

### Example 1: a small number can be slower than a big one

Take (1000, 10) and (8, 5). The first ends in 1 round, since 1000 leaves 0. The second goes (5, 3), (3, 2), (2, 1), (1, 0): 4 rounds. So the answer is pair 2.

**Why this example?** It shows that the size of the numbers alone does not decide the rounds; the quotients do.

### Brute force

Get each remainder by subtracting again and again. For 10^12 and 1 that is 10^12 subtractions.

### Optimal

Put the larger number first, then turn `(x, y)` into `(y, x % y)` until `y` is 0, counting the rounds. A remainder `x % y` is always less than half of `x`, so two rounds at least halve both numbers. The slowest case is two neighbouring Fibonacci numbers (1, 1, 2, 3, 5, 8, ...), where every quotient is 1, and even that stays below 60 rounds here. So 20000 pairs cost about a million steps. Keep the best pair and replace it only for strictly more rounds.

## Writing The Solution

Read the input, call `slowestPair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-railway-signal-remainder-run]]

The time complexity is O(t log M), M is the largest number and the extra space is O(t).

Common mistake: not putting the larger number first. The first step then only swaps the two, and counting it gives one round too many.

**A remainder halves the larger number, so Euclid needs very few rounds.**
