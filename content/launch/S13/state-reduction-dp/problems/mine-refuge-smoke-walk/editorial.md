## Problem

**Choose refuges so that their cost plus the walking charges is the smallest.**

```text
Input              Output
6                  32
1 2 2 1 5
3 1 2 2 1 4
20 9 15 15 12 30
```

Refuges in 2 and 5 cost 21. Four crews walk one tunnel each and add 11. The bill is 32.

## Understand The Problem

- The charge grows with the square of the distance.
- A crew may walk up, down, or through a parent into another branch.
- At least one refuge is needed.

> **Note:** Every refuge costs at most 10^4, but the mine can be one long line of 50000 chambers.

## Coming Up With The Solution

### Example 1: a line with a cheap end

Take a line of 4 chambers with crews of 1 and costs 3, 9, 9, 9. One refuge in chamber 1 gives 3 + 1 + 4 + 9 = 17. A second one in chamber 4 costs 9 and saves 9 + 3 = 12, since chamber 3 now walks one tunnel. The bill falls to 14.

**Why this example?** The new refuge helps every chamber near it, not only one.

### Brute force

For each chamber try each refuge. With 50000 chambers these are 2.5 · 10^9 pairs.

### Optimal

Let a crew walk `d` tunnels. Every chamber on the way goes to the same refuge. Open a new one halfway: the far half of the way saves about `d³ / 4` in all, exactly `d(d+1)² / 4` for odd `d`. A refuge costs at most 10^4, so `d ≤ 33`. For each chamber and `k` keep two bills: the refuge is `k` tunnels away outside its part, or inside it. A child pays the smaller of two numbers: the same refuge at distance `k + 1`, or its own best plan. If the refuge is inside one child's part, that child uses `k - 1` instead.

## Writing The Solution

Read the input, call `safestPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mine-refuge-smoke-walk-run]]

The time complexity is O(n · ∛C), C is the largest cost and the extra space is O(n · ∛C).

Common mistake: forgetting that the other children may also use a refuge inside one child's part.

**When everyone on a long way pays, a best plan has no long ways.**
