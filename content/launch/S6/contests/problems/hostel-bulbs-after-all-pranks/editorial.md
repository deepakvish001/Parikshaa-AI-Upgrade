## Problem

**Flip whole branches of a wiring tree many times and print the final bulbs.**

```text
Input       Output
6 2         110011
1 1 2 2 3
101100
2 3
```

Switches 2 and 3 cover every room except room 1, each exactly once.

## Understand The Problem

- Room `p_i` feeds room `i`, and it always has a smaller number.
- A press reaches the room and everything below it.
- Two flips of one bulb cancel.

> **Note:** The order of the presses does not matter at all.

## Coming Up With The Solution

### Example 1: a short wire

Rooms 1, 2, 3 sit on one wire. Press room 1 and then room 2. Bulb 1 flips once. Bulbs 2 and 3 flip twice, so they are as before.

**Why this example?** It shows that presses higher up and lower down add up on the same bulb.

### Brute force

Do each press as it comes and flip every room below it. Pressing room 1 again and again costs n flips each time, 3.6 billion in all.

### Optimal

A bulb flips as many times as there are presses on the rooms from it up to room 1. Only odd or even matters. First mark each room whose own switch is pressed an odd number of times. Then go through rooms 2 to n and combine each mark with the parent's mark using xor. The parent has a smaller number, so its mark is already complete. Finally flip the bulbs that carry an odd mark.

## Writing The Solution

Read the input, call `finalLights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-bulbs-after-all-pranks-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: pushing the marks from room n down to room 2, so a child reads its parent too early.

**Collect all the updates first, then push them down once.**
