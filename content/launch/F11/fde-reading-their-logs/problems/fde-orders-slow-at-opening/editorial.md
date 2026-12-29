## Problem

**Find out in which step the slow orders lose their time, and which orders never came out.**

```text
Input
1
{"marks": [{"ms": 0, "order": 1, "step": "received"}, {"ms": 1, "order": 1, "step": "risk"}, {"ms": 31, "order": 1, "step": "exchange"}, {"ms": 36, "order": 1, "step": "done"}, {"ms": 40, "order": 2, "step": "received"}, {"ms": 75, "order": 2, "step": "risk"}, {"ms": 95, "order": 2, "step": "exchange"}, {"ms": 995, "order": 2, "step": "done"}], "limit": 100}

Output
{"hanging": [], "parts": [{"ms": 900, "step": "exchange"}, {"ms": 35, "step": "received"}, {"ms": 20, "step": "risk"}], "slow": 1}
```

Only order 2 is slow. Its 955 ms are 35, 20 and 900, so the exchange step is the one to talk about.

## Understand The Problem

- A mark says that a step begins; its end is the order's next mark.
- The fast orders are left out completely.
- An order without `done` has no length yet, so it is listed apart.

> **Note:** Give the customer both numbers: how many orders are slow, and where their time goes. One without the other starts a quarrel.

## Coming Up With The Solution

### Example 1: ten fast orders and one slow one

Ten orders spend 30 ms in risk and 5 in exchange. One spends 30 in risk and 400 in exchange. Over all orders risk is 330 ms and exchange 450, nearly equal. In the slow order alone it is 30 against 400.

**Why this example?** The same log gives a muddy answer for all orders and a clear one for the slow.

### Brute force

Pick the marks of each order out of the whole log and add them up step by step. With 2000 orders and 8000 marks that is 16,000,000 looks.

### Optimal

One pass puts each mark into its order's list. Then look at each list: its last mark says done or hanging, last minus first says slow or not. In a slow list each neighbour pair gives its difference to the step of the earlier mark.

## Writing The Solution

Read the input, call `slow_parts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: Giving the time to the step that follows. Then the exchange's wait is booked on whatever came next, and again the wrong team is called.

**Ask the slow requests where they were, not the average.**
