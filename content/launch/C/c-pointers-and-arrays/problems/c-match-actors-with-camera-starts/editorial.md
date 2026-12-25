## Problem

**How many actors can get their own camera start within their waiting time?**

```text
Input        Output
5            2
3 10 20 30
3 12 21 36
```

The first two actors get starts 2 and 1 minutes after they are ready. The third would wait 6 minutes, which is more than 5.

## Understand The Problem

- A start earlier than the ready time cannot be used by that actor.
- Waiting exactly `w` minutes is allowed.
- Each start serves one actor only.

> **Note:** both lists are already sorted.

## Coming Up With The Solution

### Example 1: one early start

Take ready times 4 and 9, starts 2, 6 and 20, and `w = 3`. Start 2 is before 4, so the start pointer moves. Now 6 is 2 minutes after 4: one shot, both pointers move. Start 20 is 11 minutes after 9, too long, so the actor pointer moves. The actor list is finished, and the answer is 1.

**Why this example?** all three decisions of the walk happen once each.

### Brute force

Try to give every actor a start, moving earlier actors to other starts when that frees one. It finds the best answer but costs far too much for 20000 of each.

### Optimal

Keep `a` and `b` on the earliest unused actor and start. If `*b < *a`, that start is too early for this actor and every later one: move `b`. If `*b - *a > w`, this actor cannot use it or any later start: move `a`. Otherwise pair them: giving the earliest actor the earliest start he can use never costs another shot. Stop when either pointer reaches its end.

## Writing The Solution

Read the input, call `countShots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(1).

Common mistake: moving both pointers after a failed comparison, which throws away a value that could still be used.

**Move the pointer whose value can never match again.**
