## Problem

**Find the cheapest way to split the belt into groups of 1, 2 or 3 neighbours.**

```text
Input            Output
5 15             115
40 30 20 50 10
```

The group `40 30 20` pays 70 because 20 is free. The pair `50 10` pays 45. Together 115, and no other split is lower.

## Understand The Problem

- Groups are made of neighbours, in the belt order.
- The pair price is never below 0.
- In a group of three only the cheapest item is free.

> **Note:** A local choice, such as always taking three, can leave bad items for later. So compare all choices for the last group.

## Coming Up With The Solution

### Example 1: two costly items in the middle

Take prices 1, 100, 100, 1 and `d = 0`. Best totals are 1 for one item and 101 for two. For three, the triple pays 200 and beats 201. For four, ending with a single gives 201, a pair gives 101 + 101 = 202, and a triple gives 1 + 200 = 201. The answer is 201.

**Why this example?** Cutting `1 100 100` first looks tempting, and the walk shows that every ending has to be checked.

### Brute force

Try every split into sizes 1, 2 and 3. The number of splits grows like 1.8 to the power `n`, so even 40 items take too long.

### Optimal

Look at the group that contains the last item. It has size 1, 2 or 3, and everything before it is a shorter belt solved already. So `best[i]` is the lowest of the three choices. Fill it from 1 to `n` and print `best[n]`. The total can reach 100000 times a billion, so use 64-bit.

## Writing The Solution

Read the input, call `lowestBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bill-combo-offers-lowest-total-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking groups of three from the start because "one free" sounds best. A pair discount or a better cut later can save more.

**When the belt is cut into short pieces, decide the last piece and reuse the shorter answers.**
