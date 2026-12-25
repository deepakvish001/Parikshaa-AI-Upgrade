## Problem

**How can a plan hold other plans, answer for all of them and be copied without sharing?**

```text
Input       Output
6           24 1
rect 2 3    12 1
group
add 2 1
widen 1 1
show 1
show 2
```

The rectangle of 2 by 3 is copied into the group. Plan 1 grows to 3 by 4, twice the area 24. The group still shows 12.

## Understand The Problem

- `add` stores what the plan looks like now; later changes to that plan do not reach the group.
- `pieces` counts leaves, not direct members.

> **Note:** a group may be added to itself, which doubles it.

## Coming Up With The Solution

### Example 1: a group inside a group

Make a 1 by 2 rectangle and put it twice into group A. Put A into group B. B has one member but 2 pieces and twice the area 8. Widen B by 1: its rectangles become 2 by 3 and B shows 24, while A still shows 8.

**Why this example?** it needs recursion for the count and a deep copy for the widening.

### Brute force

Forget the tree and keep every plan as a list of pieces, copying the list on every add. The numbers come out right, but each new operation on groups must be written against the list, and there is no real design.

### Optimal

Leaves and groups share one abstract base, so a group never needs to know what its members are. It owns them in a `vector<unique_ptr<Shape>>` and answers each question by asking every member. A `unique_ptr` cannot be copied, so copying goes through the virtual `clone`: a leaf returns a copy of itself and a group builds a new group from clones of its members. `add` makes the clone first and pushes it after, which keeps adding a group to itself safe.

## Writing The Solution

Make one `Group`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * p) and the extra space is O(q * p).

Common mistake: sharing member pointers between a group and its copy.

**A virtual `clone` gives a deep copy through a base pointer.**
