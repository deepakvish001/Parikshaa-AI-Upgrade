## Problem

**How do you keep one call of every run of equal neighbouring calls?**

```text
Input   Output
5       1
12 1    4
12 1    12 1
12 2    12 2
30 1    30 1
12 2    12 2
```

The second call equals the first and goes. The call for platform 2 differs from the one before it, and so do the last two, so four calls remain.

## Understand The Problem

- Only calls that stand next to each other are compared.
- Both fields must match.
- The vector itself must end up shorter.

> **Note:** `unique` moves items; only `erase` changes the size.

## Coming Up With The Solution

### Example 1: a button pressed thrice

Take the calls (3,1), (3,1), (3,1), (5,2), (3,1). `unique` keeps (3,1), skips two copies, keeps (5,2) and then (3,1) again, moving them to the front. It returns the place after the third kept call. Two leftover items lie behind it, and `erase` cuts them off. Two calls were removed.

**Why this example?** the same call appears on both sides of another one, and both stay.

### Brute force

Walk the vector and call `erase` on each repeat. Every erase shifts all later items, so a long stuck button with a hundred thousand calls needs billions of moves.

### Optimal

`std::unique` walks once. It copies each item that differs from the last kept one to the front and returns an iterator to the new logical end. `Call` has no `==`, so pass a lambda that compares train and platform. The distance from that iterator to `end()` is the number removed; take it before erasing, then call `calls.erase(last, calls.end())`.

## Writing The Solution

Read the input, call `removeRepeats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: sorting first, or using a set of seen calls. Both also throw away a later announcement that is real news.

**`unique` gathers, `erase` removes, and only neighbours are compared.**
