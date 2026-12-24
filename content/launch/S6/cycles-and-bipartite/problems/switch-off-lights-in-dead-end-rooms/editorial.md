## Problem

**Find which rooms and corridors remain lit after the peon has switched off every possible light.**

```text
Input   Output
9 9 1   5 5
5
1 2
2 3
3 1
3 4
4 5
1 6
6 7
7 8
2 9
```

The chain 8, 7, 6 hangs from room 1 and room 9 hangs from room 2, so all four go dark. The office in room 5 holds up the chain 3, 4, 5. Five rooms and five corridors remain.

## Understand The Problem

- Only corridors to lit rooms are counted when the peon looks at a room.
- An office never goes dark, even with no lit neighbour.
- The order of switching off does not change the final answer.

> **Note:** Switching a light off can only make other rooms readier, never less ready.

## Coming Up With The Solution

### Example 1: a ring with one tail

Take a ring 1-2-3 with a tail 3-4-5 and no office. Room 5 has one corridor, so it goes dark. Now room 4 has one lit neighbour and goes dark too. The ring rooms each have two, so 3 rooms and 3 corridors remain.

**Why this example?** Room 4 was not ready at the start. It shows that new dead ends appear.

### Brute force

Go over all rooms again and again until nothing changes. On one long line this needs as many rounds as rooms, billions of steps.

### Optimal

Keep for each room the number of lit neighbours. Put every non-office room with at most 1 into a queue. Take a room out, switch it off, subtract its remaining corridors from the total, and lower each lit neighbour by 1. A neighbour that drops to exactly 1 and is not an office joins the queue. Every room enters the queue once.

## Writing The Solution

Read the input, call `stillLit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:switch-off-lights-in-dead-end-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: switching off only the dead ends seen at the start, or forgetting to protect offices later.

**Peel dead ends with a queue of degrees; what is left are cycles and the paths that hold on to protected rooms.**
