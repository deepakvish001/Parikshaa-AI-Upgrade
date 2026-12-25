## Problem

**Pawns slide left through gates, one per gate and second. Find how many seconds something moves.**

```text
Input         Output
6 4           5
4 0 4 0 3 2
```

Four pawns must enter tray 2 from tray 3, one per second, but tray 3 also has to be full again at the end. That needs a fifth second.

## Understand The Problem

- All gates look at the trays at the start of the second.
- In the end the left trays are full, so the final number `G_i` of crossings at each gate is known.
- The answer is the first time when every gate has reached `G_i`.

> **Note:** The answer can pass 32 bits.

## Coming Up With The Solution

### Example 1: two trays that must wait

Take s = 2 and trays 0, 2, 2. Gates 1 and 2 must pass 2 pawns each. Second 1: gate 2 sees tray 2 full, so only gate 1 moves: 1, 1, 2. Second 2: both move: 2, 1, 1. Second 3: gate 2 moves: 2, 2, 0. So 3 seconds, although each gate passes only 2.

**Why this example?** It shows a gate that loses a second because of its neighbour.

### Brute force

Playing each second costs n steps, and the game can last over 10^13 seconds.

### Optimal

Let `F_i(t)` be the crossings at gate `i`. A tray's content follows from its two gates, so `F_i(t+1) = min(F_i(t) + 1, F_{i-1}(t) + free_i, F_{i+1}(t) + have_{i+1})`. Unrolled, this is the cheapest walk of `t` steps over the gates: waiting costs 1, a step costs free places or pawns, and the end gates stay 0. A step to and fro over a tray costs `s ≥ 2`, no less than two waits, so only straight walks with waiting count. Gate `i` is done at time `t` when no gate within `t` steps gives less than `G_i`. Sliding windows test this in O(n), and binary search finds `t`.

## Writing The Solution

Read the input, call `secondsToRest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pawns-sliding-to-first-trays-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: allowing walks longer than `t`. In a long full part they are free and fake a delay.

**Count crossings, not pieces, and the process becomes a shortest path.**
