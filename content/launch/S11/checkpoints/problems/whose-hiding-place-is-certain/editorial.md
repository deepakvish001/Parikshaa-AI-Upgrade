## Problem

**For each member, find the locker his packet is in for every valid way of hiding, or report that there is no way.**

```text
Input   Output
7 7     0 0 3 4 5 6 7
1 2
2 1
3 1
4 3
5 4
6 6
6 7
```

A chain ending at locker 5 is filled from its end. Members 1 and 2 share lockers 1 and 2 and can swap, so both print 0.

## Understand The Problem

- Each member picks one of his two lockers, and no locker is picked twice.
- A locker is certain for a member only if every valid way uses it.
- One impossible group makes the whole answer `-1`.

> **Note:** Two members with the same two lockers are both uncertain, even though both lockers are surely used.

## Coming Up With The Solution

### Example 1: a path with and without an extra member

Take lockers 1 to 3 with members `(1,2)` and `(2,3)`. Member 1 can use 1 with member 2 using 2 or 3, or member 1 uses 2 and member 2 uses 3. Nothing is certain. Add a third member `(3,3)`. Now he holds locker 3, so member 2 must use 2 and member 1 must use 1.

**Why this example?** One extra member turns a free path into a fully forced one.

### Brute force

Try both lockers for every member. That is up to 2^50000 ways.

### Optimal

Draw lockers as points and members as lines. In a connected group, if lines exceed points it is impossible. If lines are fewer than points, the group is a tree with one spare locker, and the spare can be moved to any point, so no member is forced. If the two counts are equal, every locker is filled. A locker with one possible member must take him; remove them and repeat. What remains is a ring that can be filled in two directions, except a member whose two lockers are the same.

## Writing The Solution

Read the input, call `certainLockers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:whose-hiding-place-is-certain-run]]

The time complexity is O(n + s) and the extra space is O(n + s).

Common mistake: Removing one-member lockers in groups that still have a spare locker.

**Count points and lines of each group before you force anything.**
