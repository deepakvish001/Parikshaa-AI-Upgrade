## Problem

**Seal every leak so that the total steam lost is as small as possible.**

```text
Input   Output
3 5     37
3 1
6 4
10 2
```

The robot starts at 5 and seals 6, then 10, then 3, at minutes 2, 7 and 15. The loss is 8 + 14 + 15 = 37.

## Understand The Problem

- A leak loses steam from minute 0 until its sealing minute ends.
- An open leak cannot be passed; it is sealed on arrival.
- Only the order of sealing matters.

> **Note:** Because no open leak can be passed, the sealed leaks are always a block of neighbours.

## Coming Up With The Solution

### Example 1: two leaks on either side

Start at 4 with a leak at 2 losing 1 and a leak at 5 losing 3. Going right first: the right leak ends at minute 2, loses 6, then 3 metres and 1 minute end the left one at minute 6, loses 6. Total 12. Going left first: minute 3 loses 3, then minute 7 loses 21. Total 24.

**Why this example?** The heavy leak should be sealed early even though it is not much nearer.

### Brute force

Try every allowed order: at each step go to the next open leak on the left or right. The orders double with each leak, hopeless for 1000.

### Optimal

Sealed leaks form a block of neighbouring positions, and the robot stands at one end of it. It can begin only with a leak next to the start. Instead of tracking the clock, charge each move at once: during a move of t minutes every leak outside the block loses t times its loss. So a state is (block, side). Extend the block to the left or right neighbour and add the walking time plus the sealing minute, times the total loss still open. Do this by block length, keeping two arrays.

## Writing The Solution

Read the input, call `leastSteam`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:steam-leaks-robot-sealing-minu-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: leaving out the loss during the sealing minute, or charging only the leaks on one side.

**When waiting costs everyone who remains, pay the cost at each move.**
