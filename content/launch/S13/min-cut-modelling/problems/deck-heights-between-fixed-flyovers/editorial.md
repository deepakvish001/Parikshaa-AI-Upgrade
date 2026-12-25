## Problem

**Choose the free deck heights so that all ramps together cost the least.**

```text
Input              Output
7 6                30
0 2 5 7 10 -1 -1
1 6 2 1
3 6 1 1
6 5 3 2
2 7 1 2
7 4 1 1
6 7 1 1
```

With both free decks at height 5 the total is 30. The gaps have lengths 2, 3, 2 and 3, and one centimetre in them costs at least 2, 3, 4 and 3. So no choice costs less than 4 + 9 + 8 + 9 = 30.

## Understand The Problem

- `-1` marks a free deck; `0` is a real height.
- A ramp pays `up` when it climbs from `u` to `v`, and `down` when it falls.
- Heights are up to `10^9`, so you can never go through them one by one.

> **Note:** Up and down prices differ, so the direction of a ramp matters.

## Coming Up With The Solution

### Example 1: two free decks in a line between 0 and 6

The ramps cost 2, 9 and 3 per centimetre both ways. There is one gap of length 6. The cheapest cut is the ramp of price 2, so the total is 12: both free decks stand at 6.

**Why this example?** From the state with both decks at 0, which costs 18, moving one deck alone makes it worse.

### Brute force

Even with 16 useful heights a deck, 300 free decks give `16^300` choices.

### Optimal

Count the cost step by step. A ramp pays for the step from x to x + 1 when exactly one of its ends is above it. So each step is a cut between decks fixed above and decks fixed below. All steps of one gap share the same fixed decks, so one minimum cut times the gap length is enough. Going up, fewer decks are forced above, so the cuts can be nested and give real heights.

## Writing The Solution

Read the input, call `cheapestDecks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:deck-heights-between-fixed-fly-run]]

The time complexity is one minimum cut for each gap between neighbouring built heights, at most 15 and the extra space is O(n + m).

Common mistake: fixing only the decks at the two ends of a gap. All built decks above and below it count.

**A difference of numbers is a sum of cuts, one for each step.**
