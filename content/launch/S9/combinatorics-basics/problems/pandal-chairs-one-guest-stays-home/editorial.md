## Problem

**For every guest, count the seatings of all the others.**

```text
Input     Output
4         12 6 2 2
1 2 4 4
```

The limits are 1, 2, 4, 4. Without the guest with limit 1, the others have 2, then 4 - 1 = 3, then 4 - 2 = 2 free chairs, so 12 ways. The other three cases give 6, 2 and 2.

## Understand The Problem

- `a[i]` is the largest chair number guest `i` accepts.
- Exactly one guest is missing in each count.
- The guests are different people, so swapping two chairs gives a new way.

> **Note:** A count can be 0 for some guests and not for others.

## Coming Up With The Solution

### Example 1: three guests with limits 2, 2, 3

With everybody, the choices are 2, 1, 1. Without the first guest, the rest have limits 2 and 3: 2 choices, then 2, so 4 ways. Without the last one, limits 2 and 2 give 2 ways.

**Why this example?** It shows that guests after the missing one gain a chair.

### Brute force

Try every chair for every guest, which is exponential. Even removing each guest, sorting again and multiplying is about 5 billion steps for 70000 guests.

### Optimal

Seat guests from the smallest limit. All chairs taken earlier lie inside the next guest's range, so the guest at place `p` (from 0) has `a - p` choices, or 0 if that is negative. Remove the guest at place `j`. Guests before him keep `a - p`. Guests after him move one place up and have `a - p + 1`. Build suffix products of the new factors, then walk forward with a prefix product of the old ones.

## Writing The Solution

Read the input, call `countWithout`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pandal-chairs-one-guest-stays-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: dividing the full product by one factor. Later factors change too, and a factor can be 0.

**When one item leaves a sorted product, only the positions behind it shift.**
