## Problem

**Choose the order of the cows so that the total time, with the extras for nervous cows, is as small as possible.**

```text
Input   Output
4       33
5 2 7
4 1 9
6 8 4
3 3 6
```

The four cows need 18 minutes on their own. The cheaper extras are 1, 8, 3 and 2, but together they ask for a circle of "before". The cheapest change costs 1, so the answer is 33.

## Understand The Problem

- Between two neighbours exactly one extra is paid: the one of the cow that comes second.
- So only the direction of each of the `n` pairs matters.
- A set of directions can be followed by some order exactly when it has no circle.

> **Note:** On a ring the only circles are the two that go all the way round.

## Coming Up With The Solution

### Example 1: one tie saves the day

Take three cows whose pairs cost (2 or 5), (3 or 6) and (4 or 4). The cheap sides are 2, 3 and 4. The third pair costs the same both ways, so point it against the other two. No circle appears and the extras are 9.

**Why this example?** A tie can be turned for nothing, so the circle costs extra only when every pair strictly prefers one direction.

### Brute force

Try every order. Even 15 cows already have more than 10^12 orders.

### Optimal

Add all the normal times. For every pair add the smaller of its two extras. Check whether every pair is strictly cheaper clockwise, or every pair strictly cheaper the other way. If so, one pair has to be turned, so add the smallest difference. Every other set of directions has no circle, and an order that follows it always exists.

## Writing The Solution

Read the input, call `leastMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-shed-vaccination-order-run]]

The time complexity is O(n) and the extra space is O(1) extra.

Common mistake: Forgetting the circle, or checking only one of its two directions.

**Think about which choice each pair makes, and then ask which sets of choices are possible.**
