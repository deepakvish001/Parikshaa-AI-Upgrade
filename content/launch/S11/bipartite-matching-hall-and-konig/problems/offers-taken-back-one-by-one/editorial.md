## Problem

**Report the largest number of filled roles at the start and after every withdrawal.**

```text
Input     Output
2 2 3 2   2 1 1
1 1
1 2
2 1
2 1
```

With all three offers both roles are filled. Offer 2 goes, and only role 1 is wanted, so the answer is 1. It stays 1 after offer 1 goes.

## Understand The Problem

- Offers are only removed, never added, in the given order.
- The casting can change completely after each withdrawal.
- Actors without a role are called free.

> **Note:** Removing is awkward: a used offer may or may not be replaceable, and the replacement can start at any free actor.

## Coming Up With The Solution

### Example 1: one line of three offers

Offers (1,1), (2,1), (2,2), taken back in the order 3, 1. Backwards we start with offer 2 alone: 1 role. Add offer 1: role 1 is already taken and nothing changes. Add offer 3: actor 2 moves to role 2 and actor 1 takes role 1: 2 roles. Forward the answers read 2, 1, 1.

**Why this example?** The last added offer creates a path that moves an actor who already had a role.

### Brute force

Build a new matching after each withdrawal. With 30000 offers and 30000 withdrawals this is far beyond the time limit.

### Optimal

Read the withdrawals backwards. Each step adds one offer, and the answer grows by 0 or 1. Keep all actors and roles reachable from free actors by alternating paths. A new offer matters only if its actor is reached and its role is not; then continue the search from there. If a free role is found, flip the path, add 1 and rebuild the reached set. Rebuilds happen at most 1000 times and cost 30000 each. Between rebuilds every offer is looked at only a constant number of times.

## Writing The Solution

Read the input, call `rolesAfterDrops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:offers-taken-back-one-by-one-run]]

The time complexity is O(min(a, b) · k) and the extra space is O(a + b + k).

Common mistake: keeping the old marks after the matching changed. They describe paths that no longer exist.

**When removals are hard, turn time around.**
