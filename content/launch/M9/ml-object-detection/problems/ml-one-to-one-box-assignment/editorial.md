## Problem

**Pair guesses with vehicles so that the total cost is the smallest, and work out the loss of that pairing.**

```text
Input                 Output
1                     -0.50000000 0.69314718
2 1 1 1 1 1 0.5
0 0 0.5 0.5 0.2 0.2
0 0 0.5 0.7 0.2 0.2
0 0.5 0.5 0.2 0.2
```

The guess on the car costs -0.5 and the other one more, so the first is paired. With equal logits both class losses are log 2, whatever the weights.

## Understand The Problem

- The pairing uses the probability, the loss uses its logarithm.
- An unpaired guess counts with weight `w_empty`, above and below the fraction.
- With more vehicles than guesses, some vehicles take no part.

> **Note:** In training the pairing is not differentiated. It only says who learns what; the gradient flows through the loss.

## Coming Up With The Solution

### Example 1: two guesses, two cars

Costs: guess 1 has 1 and 2, guess 2 has 2 and 9. The cheapest pair first gives 1 and then 9, total 10. Moving guess 1 to car B costs 2, and guess 2 takes car A for 2: total 4.

**Why this example?** One small step back, from 1 to 2, saves 7 later.

### Brute force

Try every pairing. For 10 and 10 that is 3.6 million, for 200 and 200 it never ends.

### Optimal

Build L1, GIoU and probabilities as `(N, M)` tables. Add the rows of the shorter side one at a time. From the new row, grow the set of reached columns: always take the nearest column; if it is in use, go on from the row that owns it. Prices for rows and columns keep all reduced costs at 0 or more, so the first free column reached ends the cheapest chain. Raise the prices, shift the pairs along the chain. Each step is a few array operations.

## Writing The Solution

Read the input, call `match_and_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(min(N, M)^2 max(N, M)) and the extra space is O(N M).

Common mistake: Taking the smallest entry again and again. It looks right on easy photos and fails in a crowded lot.

**Keep the best pairing so far, and let every newcomer push along the cheapest chain.**
