## Problem

**Find the cheapest order to pull out all poles between the two permanent ones.**

```text
Input     Output
4         23
4 2 3 5
```

The poles are 4, 2, 3, 5. Pulling 2 first costs 2 × 4 = 8, and then 3 has neighbours 4 and 5, costing 15. The total 23 is less than the 25 of the other order. So the smallest total is 23.

## Understand The Problem

- The two end poles never move.
- A pull is priced with the neighbours at that moment, not the first ones.
- Every temporary pole is pulled exactly once.

> **Note:** The cost uses the height of the removed pole and of the taller neighbour.

## Coming Up With The Solution

### Example 1: a tall pole that should leave early

Take 3, 1, 6, 3. Pulling 1 first costs 1 × 6 = 6, then 6 costs 6 × 3 = 18, total 24. Pulling 6 first costs 6 × 3 = 18, then 1 costs 1 × 3 = 3, total 21. The second order is better, because the 1 no longer sits beside a tall wall.

**Why this example?** It shows that pulling the cheapest pole right now is not always right.

### Brute force

Try every temporary pole as the next pull. That is a factorial number of orders, hopeless for 298 poles.

### Optimal

Think backwards. Between standing poles `i` and `j`, some pole `k` is pulled last. At that moment its neighbours are `i` and `j`, so it costs `h[k] × max(h[i], h[j])`. Before that, the parts `i..k` and `k..j` never touched each other. So `dp[i][j]` is the best `dp[i][k] + dp[k][j] + h[k] × max(h[i], h[j])`. Fill by the distance between `i` and `j`.

## Writing The Solution

Read the input, call `removalCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bridge-poles-taller-neighbour-run]]

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: choosing the pole removed first; then the two sides still depend on each other.

**If removals change the neighbours, fix what is removed last.**
