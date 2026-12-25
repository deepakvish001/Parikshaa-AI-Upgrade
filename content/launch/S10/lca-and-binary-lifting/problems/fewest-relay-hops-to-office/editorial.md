## Problem

**For each request, count the fewest radio sends from u up to v.**

```text
Input         Output
6 4           2
1 2 3 4 5     1
0 0 0 3 1 2   2
6 1           2
6 4
6 3
5 1
```

In the second sample pole 3 reaches pole 1 directly. Pole 4 can only reach pole 2, which cannot send, so the answer is -1.

## Understand The Problem

- A send goes only upwards, to any pole within the range.
- `v` is always on the way from `u` to the office.
- `u` equal to `v` needs 0 sends.

> **Note:** Being able to send to any pole in range, not only the farthest, is what makes the message stoppable at v.

## Coming Up With The Solution

### Example 1: a strong radio in the middle

Take the line 1 to 6 with ranges 0, 0, 0, 4, 1, 2 for poles 1 to 6. From pole 6 the message can reach poles 5 and 4. Pole 4 has range 4, so from it pole 1 is in range. Two sends.

**Why this example?** The pole that looks farthest is not always the useful one; the radio that reaches highest is.

### Brute force

Search the route layer by layer for every request. A route of 40000 poles and 30000 requests is far too slow.

### Optimal

After some sends the message can be anywhere from u up to a highest pole H. The next highest pole is the best that any radio in that stretch can reach, so take the radio whose top is highest. Starting from a chosen pole, the new part of the stretch lies within its own range, so the next choice depends only on the chosen pole. Find that choice for every pole with a minimum table over the range. Then double the choices and count how many are needed until one reaches v. If the choice stops moving first, print -1.

## Writing The Solution

Read the input, call `fewestHops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-relay-hops-to-office-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: always sending to the farthest pole in range.

**In jump problems keep the highest reachable point and double the greedy choice.**
