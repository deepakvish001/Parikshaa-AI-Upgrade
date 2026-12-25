## Problem

**Label every spot W, L or D for the child who moves first.**

```text
Input   Output
5 6     WLLDD
00100
1 2
2 3
4 3
4 5
5 5
5 3
```

Spot 3 is a dead end with a bell, which makes spot 2 lose and spot 1 win, while 4 and 5 can loop for ever.

## Understand The Problem

- A path is one move, and it can lead to the same spot.
- A bell gives the mover one more move, not a new token.
- `D` means nobody can force an end.

> **Note:** Arriving at a bell dead end is bad: you must move again and cannot.

## Coming Up With The Solution

### Example 1: a short chain

Take the chain 1 to 2 to 3 with a bell only at 3. Spot 3 is L. From 2 the move rings the bell, the same child must move at 3 and loses, so 2 is L. From 1 the move goes to 2, without a bell, so the other child is at an L spot. So 1 is W.

**Why this example?** The same dead end helps or hurts depending on the bell.

### Brute force

Go over all spots again and again, settling what the exits now decide. On a long chain each round settles one spot, about 2.5 times 10^9 steps.

### Optimal

Dead ends are L. Take settled spots from a queue and look at paths coming into them. For v with a bell the mover keeps the turn, so v being W is good for the start. Without a bell, v being L is good. A good path makes the start W at once. Otherwise lower its count of exits; at zero all exits are bad and it is L. Each path is used once. Spots never reached are D.

## Writing The Solution

Read the input, call `judgeSpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garden-walk-ring-bell-again-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: flipping the result on every move and forgetting that a bell does not flip it.

**Solve game graphs from the end, and let the edge say whose turn follows.**
