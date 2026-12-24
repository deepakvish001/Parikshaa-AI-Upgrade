## Problem

**Pick add-ons within the budget with the most stars, when prices are huge and stars are small.**

```text
Input       Output
4 1000000   10
600000 7
500000 5
500000 5
900000 9
```

The two equal add-ons cost exactly 1000000 together and give 10 stars, more than the 9 of the costly one.

## Understand The Problem

- Each add-on is booked once or not at all.
- Money left over is allowed.
- The budget can be a billion paise, but all stars together are at most 10000.

> **Note:** The usual table over money cannot even be created.

## Coming Up With The Solution

### Example 1: the best ratio is a trap

Let the budget be 10 with add-ons (6 paise, 8 stars), (5, 6) and (5, 6). The first has the best ratio, but then nothing else fits and you get 8. The other two cost 10 and give 12.

**Why this example?** It shows that picking greedily is wrong even with small numbers.

### Brute force

Try all sets of add-ons. With 100 add-ons that is 2^100 sets, far too many.

### Optimal

Turn the table around. Let `low[v]` be the lowest price of a set with exactly `v` stars. `low[0]` is 0 and everything else starts as very large. For each add-on, walk `v` downwards and compare `low[v]` with `low[v - stars] + price`. The downward walk uses each add-on once. At the end, the answer is the largest `v` with `low[v]` at most `B`. The work is at most 100 × 10000, a million steps.

## Writing The Solution

Read the input, call `mostStars`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tour-packages-with-huge-budget-run]]

The time complexity is O(n · S), S is the sum of the stars and the extra space is O(S).

Common mistake: storing the prices in a 32-bit integer. A sum of add-ons can reach 100 billion paise.

**When the capacity is huge and the values are small, index the table by value.**
