## Problem

**Keep a line of families that can be served from the front, left from the back and turned around.**

```text
Input        Output
7            3
JOIN rao 3   5
JOIN sen 2   sen
TURN         9
JOIN rao 4   rao
SERVE 3      rao 6
FRONT        NOT ENOUGH
SERVE 10
```

After the turn, sen is first and rao is last. Four rao people join the back group. Serving 3 ends on a rao person, and only 6 are left, so SERVE 10 is refused.

## Understand The Problem

- A group is one family's people who stand together.
- TURN moves nobody; it only changes which end is the front.
- A refused command changes nothing.

> **Note:** The numbers can be huge, so one entry for each person does not work.

## Coming Up With The Solution

### Example 1: a turn between two joins

Take JOIN amit 2, then TURN, then JOIN amit 1. The back after the turn is still the amit group, so the line has one group of 3.

**Why this example?** It shows that the back of the line depends on the direction.

### Brute force

Keep one entry per person. A single command can add 10^9 people, so memory and time both fail.

### Optimal

Keep a deque of (name, count) groups, a flag `turned` and the total. The front is one end or the other depending on the flag. Every group is created once and removed once, so the cost is constant on average.

## Writing The Solution

Make one `TicketLine`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:turning-counter-queue-families-run]]

The time complexity is O(1) amortised per command and the extra space is O(q).

Common mistake: removing people before checking the total, so a refused command still changes the line.

**To reverse a deque, flip a flag instead of moving data.**
