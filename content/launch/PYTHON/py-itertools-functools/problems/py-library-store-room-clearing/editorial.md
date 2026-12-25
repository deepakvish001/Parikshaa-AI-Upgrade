## Problem

**What is the cheapest way to bring a count of books to zero with a branch's four prices?**

```text
Input         Output
3             0
10 10 12 15   35
1 1 50 50     3
1 0
1 6
2 3
```

Six books cost 60 to give away one by one. The half van then three books cost 12 plus 25. The big van then two books costs 15 plus 20, which is the smallest, 35.

## Understand The Problem

- A van step needs an exact multiple; `one` and `add` move the count to one.
- The two branches have different prices for the same counts.
- `n` can be `10^12`, so a table over all counts is impossible.

> **Note:** taking in a book can be cheaper than giving books away.

## Coming Up With The Solution

### Example 1: rounding up

Take `one = 9`, `add = 2`, `half = 1`, `third = 50` and `n = 3`. Giving away one by one costs 27. Rounding down: give one, halve, give the last: 9 + 1 + 9 = 19. Rounding up: take one, halve 4 to 2, halve to 1, give it: 2 + 1 + 1 + 9 = 13.

**Why this example?** the best plan first makes the count larger.

### Brute force

Treat each count as a point, each step as a priced road, and run Dijkstra to zero. It is right for any prices, but needs memory for millions of counts already at `n = 10^6`.

### Optimal

Between two van steps you only walk to a multiple. Walking further than the nearest one is wasted, since the same change after the van is made with fewer books. So for each van try `n // d` and `n // d + 1`, or give everything away. The counts met are only about `n / (2^i 3^j)`, a few thousand, and `lru_cache` answers each once. The price tuple is an argument, so it is part of the key; `partial` binds it.

## Writing The Solution

Read the input, call `make_teller`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * log^2 n) and the extra space is O(q * log^2 n).

Common mistake: one dictionary keyed by the count alone, shared by both branches.

**Everything the answer depends on belongs in the cache key.**
