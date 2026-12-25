## Problem

**Serve all calls in order with two vans at the least cost.**

```text
Input        Output
3 1 3 0 10   6
2 9 3
```

Sending A, then B, then A costs 2 + 3 + 1 = 6, and no other choice is cheaper.

## Understand The Problem

- The vans have different prices per kilometre.
- Only the current call's van is forced to a known place.
- Costs can pass 2^31.

> **Note:** A greedy choice for each call alone can leave both vans far from the next calls.

## Coming Up With The Solution

### Example 1: a short alternation

Vans stand at 0 and 10 and both cost 1 per km. Calls are 6, 0, 6, 0. Sending the right van to 6 costs 4; then the left van is already at 0, the right one at 6, and the other calls cost nothing. The total is 4.

**Why this example?** It shows why positions, not just the current cost, matter.

### Brute force

A table over pairs of positions is correct but grows with every call and takes about n² steps.

### Optimal

After call `r` one van is at `r`. Store `F_A[y]` (A at `r`, B at `y`) and `F_B[y]` the other way. If the same van serves the next call, every state gets the same amount, so keep it as one offset. If the other van comes, the van at `r` stays, giving one new state at `y = r` with value `min(F[y] + w·|x − y|)`. Split `|x − y|` into two sides and keep prefix minimum Fenwick trees for each.

## Writing The Solution

Read the input, call `cheapestTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-post-vans-fixed-order-call-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: inserting the new state without subtracting the offset.

**When almost all states change by the same amount, keep the amount, not the states.**
