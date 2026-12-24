## Problem

**Find how far ahead Lata finishes when both buyers play their best.**

```text
Input   Output
3       -2
3 9 4
```

The pots are 3, 9, 4. Any first move leaves the 9 at an end, so Gopal gets it. Lata takes the larger of the other two first and ends with 7 against 9, a lead of -2.

## Understand The Problem

- Only the two end pots can be taken, so the pots left always form one row.
- The answer is a difference of totals, not Lata's total.
- A negative answer means Gopal finishes ahead.

> **Note:** Both buyers think ahead. Neither of them simply grabs the bigger pot.

## Coming Up With The Solution

### Example 1: a trap behind a bigger end

Take 2, 1, 20, 4. The bigger end is 4, but taking it shows the 20 to Gopal. Taking 2 first leaves 1, 20, 4. Gopal must take 1 or 4, and then Lata takes the 20. So the small pot is the right first move.

**Why this example?** It shows that the best move now depends on what it opens later.

### Brute force

Try both ends in every turn and follow every game. That is about 2 to the power n games, hopeless for 1000 pots.

### Optimal

Let `best(i, j)` be the largest lead that the player to move can get from pots `i` to `j`. If they take the left pot, they gain `v[i]` and the opponent then leads by `best(i+1, j)`, so the result is `v[i] - best(i+1, j)`. The right pot is the same. Take the larger. Fill `i` from right to left with one row.

## Writing The Solution

Read the input, call `potLead`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:potter-shelf-two-buyers-lead-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: keeping two totals and maximising only your own; the single difference is enough and simpler.

**In a two player range game, store the lead of the one whose turn it is.**
