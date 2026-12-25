## Problem

**Simulate a line of shared slips and say who is served at each `S`.**

```text
Input   Output
8 2     1
J 7     3
J 9     2
J 7     4
J 7
S
S
S
S
```

Persons 1 and 3 share the first slip, which then has 2 names and is full. Person 4 gets a new slip at the back, so the order of service is 1, 3, 2, 4.

## Understand The Problem

- Only the newest slip of a group can take a name.
- It must still be in the line, and have written fewer than `k` names.
- Served names still count.

> **Note:** Two numbers matter for a slip: how many names were written, and how many of them still wait.

## Coming Up With The Solution

### Example 1: a name line is not reused

Let k be 2. Persons 1 and 2 of group 4 fill one slip, and person 1 is served. Person 3 of group 4 comes. The slip has one person waiting but two names written, so person 3 starts a new slip.

**Why this example?** It separates "written" from "waiting", which is where most bugs hide.

### Brute force

Keep a list of slips and search it for the group at every arrival. With 100000 arrivals from different groups this is about 5 billion checks.

### Optimal

Keep slips in a queue. Each slip holds its own queue of people and a count of names. A map gives the newest slip of each group. Use that slip if someone on it still waits and its count is below `k`; else make a new one. Serving pops one person from the front slip, and pops the slip when it is empty.

## Writing The Solution

Read the input, call `serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:prasad-counter-group-slips-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: forgetting that the map may point to a slip that already left the line.

**A queue gives the order, and a map gives the direct door into it.**
