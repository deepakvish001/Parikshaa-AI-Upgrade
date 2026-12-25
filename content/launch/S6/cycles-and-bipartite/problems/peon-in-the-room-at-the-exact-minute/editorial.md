## Problem

**For each bell, decide whether the peon can be in that room exactly at that minute.**

```text
Input   Output
5 4 5   NYYYN
1 2
2 3
3 4
4 2
1 3
1 5
3 2
3 3
5 4
```

Room 1 has one corridor, to room 2. Coming back needs an even number of minutes unless he goes round the loop 2, 3, 4, which takes 5 minutes with the way there and back.

## Understand The Problem

- He must move every minute, so he cannot simply wait.
- Going along a corridor and back uses 2 minutes and changes nothing.
- A loop with an odd number of corridors lets him change the parity.

> **Note:** So for each room only the earliest even minute and the earliest odd minute matter.

## Coming Up With The Solution

### Example 1: a line with a triangle at the end

Take rooms 1-2-3 and a triangle 3-4-5. Room 1 is reached at minute 0, and next at minute 2. The earliest odd return goes 1, 2, 3, 4, 5, 3, 2, 1, which is 7 minutes. So a bell at room 1, minute 5 is `N`, and minute 9 is `Y`.

**Why this example?** The same room has two earliest times, one for each parity.

### Brute force

Follow the set of possible rooms minute by minute. With `t` up to 10^9 and many bells that never finishes.

### Optimal

Treat (room, parity of the minute) as a place and search over these places from (1, even). Each corridor flips the parity. A bell is `Y` when the earliest arrival with the parity of `t` exists and is at most `t`, since the extra minutes can be spent walking to and fro. If room 1 has no corridor, he cannot move, so only minute 0 in room 1 is possible.

## Writing The Solution

Read the input, call `canBeThere`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:peon-in-the-room-at-the-exact-run]]

The time complexity is O(n + m + q) and the extra space is O(n + m).

Common mistake: keeping only the shortest distance and comparing parities. A long way round an odd loop gives the other parity.

**When steps must be exact but may be wasted in pairs, search with parity in the state.**
