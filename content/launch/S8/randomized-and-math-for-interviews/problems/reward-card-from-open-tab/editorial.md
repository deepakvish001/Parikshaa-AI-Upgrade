## Problem

**For each order, find the card of one tab that owns the drawn ticket.**

```text
Input       Output
5 4         3
3 0 5 2 4   5
1 5 17      -1
4 5 10      3
2 2 9
1 3 7
```

The running totals are 0, 3, 3, 8, 10, 14. The first order draws 17 % 14 = 3, and the first total above 3 belongs to card 3.

## Understand The Problem

- A card with `w_i` tickets covers `w_i` numbers in a row, and a card with 0 tickets covers none.
- `d` is large, so only `d % S` is used.
- A tab with `S = 0` has the answer -1, and you must not divide by it.

> **Note:** The total of 30000 cards can reach 3·10^13, which does not fit in 32 bits.

## Coming Up With The Solution

### Example 1: a zero card in the middle

Take weights 2, 0, 3 and the tab 1..3 with d = 7. There are 5 tickets and t = 2. Totals are 0, 2, 2, 5. The first total strictly above 2 is at card 3, so card 3 wins, and card 2 is skipped.

**Why this example?** The ticket falls exactly on the edge of two cards, with an empty card between them.

### Brute force

For every order, sum the tab and walk card by card. With 30000 cards and 30000 orders that is near a billion steps.

### Optimal

Build the running totals once. For an order, `S = P[r] - P[l-1]` and the ticket sits at `P[l-1] + d % S` on the long line of all tickets. The totals never decrease, so binary search between `l` and `r` for the first total strictly above that position.

## Writing The Solution

Read the input, call `pickCards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reward-card-from-open-tab-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: using `>=` in the search, which gives the first ticket of a card to the card before it.

**A weighted pick is a search in running totals.**
