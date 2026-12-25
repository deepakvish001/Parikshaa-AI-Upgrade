## Problem

**Counters open along a road. Add up the best costs of a range of houses over all days so far.**

```text
Input   Output
5 6     44
1 2 3   40
2 1 5   18
1 4 1
2 3 5
1 3 9
2 2 2
```

The counter at house 4 wins for houses 3 to 5, so their daily sum falls from 15 to 5 on day 3. The counter at house 3 never wins.

## Understand The Problem

- The cost of a day uses all counters that opened up to that morning.
- The sum runs over the houses and over the days.

> **Note:** Costs never go up, because counters never close.

## Coming Up With The Solution

### Example 1: two counters on six houses

House 1 has waiting time 0 and house 6 has 2. Their costs are 0, 1, 2, 3, 4, 5 and 7, 6, 5, 4, 3, 2. The best ones are 0, 1, 2, 3, 3, 2: up to house 4, then down. If house 5 now gets a counter with waiting time 0, house 6 would pay 1 there. So the old counter of house 6 is useless.

**Why this example?** It shows the two lines between neighbours and a counter that is beaten at its own house.

### Brute force

Update every house on every day. That is 100000 · 60000 = 6 billion steps.

### Optimal

The best cost changes by at most 1 per house, and a new counter gets worse by exactly 1. So it wins on one stretch or nowhere. Keep the counters that win at their own house, sorted by place. If a neighbour already beats the new one at `p`, skip it. Else remove the neighbours that it beats, each at most once in all. Between two counters the cost is a line up and a line down. If a cost changes by `c` on day `t`, add `c` to the cost and `c · t` to the debt. The total is `cost · (t + 1) - debt`. A Fenwick tree keeps both as lines `a + b · i`.

## Writing The Solution

Read the input, call `walkingTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-ticket-counter-walks-run]]

The time complexity is O(q log q + q log n) and the extra space is O(n + q).

Common mistake: rounding the meeting point wrongly, so that one house takes the more expensive counter.

**Look at how fast the old values can change: it can turn a range minimum into one replaced stretch.**
