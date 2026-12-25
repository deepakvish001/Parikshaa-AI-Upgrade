## Problem

**Find the smallest starting money with which all orders of all counters can be done.**

```text
Input        Output
3            3
2 5 2 1 20
1 8 6
2 3 1 0 4
```

In sample 1, counter 3 needs 3 rupees and leaves the box 2 richer. That is enough to start counter 1, which needs 5 and gains 16. Counter 2, a losing order, goes last.

## Understand The Problem

- `c` is needed before `r` comes back.
- Counters may be mixed freely; the order inside one counter is fixed.
- The answer can be about `10^14`.

> **Note:** With one order per counter this is a sorting question: gaining orders first, cheapest first; then losing orders, those returning more first.

## Coming Up With The Solution

### Example 1: a small loss that guards a big gain

One counter has (6, 1) and (0, 30), another has (4, 5). Glued, the first pair needs 6 and gains 25. The other needs 4 and gains 1. Do the second first: start 4, box 5, still short of 6, so the start is 5.

**Why this example?** It shows that the block, not the single order, is what gets compared.

### Brute force

Try all ways of mixing the lists, remembering each position. The number of positions is the product of the list lengths, far too many.

### Optimal

Describe any run of orders by two numbers: the money needed to start it and its net change. Two runs in a row give need `max(a, b − net_a)`. Sorting by the rule above is right for free runs. Inside a list, if a run should come before the run just ahead of it, they are best done with nothing between them, so glue them. A stack does this in one pass. After that each list is already sorted, so sorting all blocks together respects every list. Walk through them and keep the largest shortfall.

## Writing The Solution

Read the input, call `minCash`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shared-cash-box-three-counter-run]]

The time complexity is O(T log T), T is the number of orders and the extra space is O(T).

Common mistake: picking the best front order each time. A bad front order may hide a great one.

**When a fixed order fights the greedy order, glue the pieces and run the greedy on blocks.**
