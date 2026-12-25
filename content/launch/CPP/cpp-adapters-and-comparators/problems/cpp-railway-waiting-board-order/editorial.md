## Problem

**How do you write an order where one key matters only for some items?**

```text
Input       Output
6           yes
B 11 25 1   yes
B 12 70 5   yes
B 13 40 1   12
F           3
P 13        2
P 11
```

Passenger 12 is the only senior, so it is first. Passengers 11 and 13 share the stamp, so the smaller pnr goes ahead and 13 is third.

## Understand The Problem

- Age `60` is already a senior.
- Between non-seniors the age must not be looked at.

> **Note:** a `set` has no other way to know that two items differ: only your comparator.

## Coming Up With The Solution

### Example 1: mixed group

Book pnr 2 (age 45, stamp 3), pnr 6 (age 20, stamp 1) and pnr 8 (age 66, stamp 9). Passenger 8 is senior, so it leads. Between 2 and 6 only the stamp counts, so 6 is ahead of 2. The order is 8, 6, 2.

**Why this example?** the younger passenger stands ahead because he booked earlier.

### Brute force

Keep a list; for a position, count the passengers that are ahead. It is simple but the rules must then be written out again for every question.

### Optimal

A comparator must be a strict weak ordering: no item is ahead of itself; if `a` is ahead of `b`, then `b` is not ahead of `a`; order and "equal" both carry over through a third item. Comparing in steps gives this: group (senior or not), then age only inside the senior group, then stamp, then pnr. Writing `<=` would make an item ahead of itself, and the `set` then has no defined behaviour. The pnr at the end keeps all passengers apart.

## Writing The Solution

Make one `Ahead`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: leaving out the last key; two bookings with one stamp then become one.

**Group first, compare inside the group, end with a unique key.**
