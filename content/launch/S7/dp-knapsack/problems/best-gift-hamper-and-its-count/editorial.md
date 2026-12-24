## Problem

**Find the best charm within `B` rupees and count the hampers that reach it.**

```text
Input   Output
4 5     70 2
2 30
3 40
5 70
1 5
```

The pair of items 1 and 2 and the single item 3 both give 70, so the count is 2.

## Understand The Problem

- A hamper is a set of items, each at most once.
- It may cost less than `B`.
- Items with the same price and charm are still different items.

> **Note:** The count belongs only to the best charm, not to all hampers.

## Coming Up With The Solution

### Example 1: three items with a tie

Budget 4 with items (2, 5), (2, 5) and (4, 10). The first two together give 10, and the third alone gives 10. So the answer is 10 and 2. One of the small items alone gives only 5 and is not counted.

**Why this example?** It mixes a tie of charm with smaller hampers that must be left out.

### Brute force

List every set, keep those within the budget, and count the ones with the largest charm. That is 2^100 sets at the limit.

### Optimal

Let `best[m]` be the best charm with price at most `m`, and `ways[m]` the number of sets that reach it. With no items the empty set gives charm 0, one way, for every `m`. For each item walk `m` downwards. Taking it gives `best[m - price] + charm` in `ways[m - price]` ways. If that is larger, copy both. If it is equal, add the ways. Otherwise keep the old pair. The work is a million steps.

## Writing The Solution

Read the input, call `bestHampers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-gift-hamper-and-its-count-run]]

The time complexity is O(n · B) and the extra space is O(B).

Common mistake: starting `ways` as 1 only at `m = 0` while `best` is 0 everywhere. The empty hamper is valid at every budget.

**To count optimal answers, carry a count beside each best value and merge on ties.**
