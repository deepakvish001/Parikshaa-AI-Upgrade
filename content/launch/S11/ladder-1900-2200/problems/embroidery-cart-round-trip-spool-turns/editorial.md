## Problem

**Count the stalls that have a round which changes the spool mark.**

```text
Input   Output
5 6 4   3
1 2 1
2 3 1
3 1 1
3 4 2
4 5 3
5 4 1
```

Stalls 1, 2 and 3 form a loop that turns the spool by 3 marks out of 4. Stalls 4 and 5 form a loop with total 4, which is 0 modulo 4. Lane 3 to 4 has no way back. So the answer is 3.

## Understand The Problem

- A round never leaves the group of stalls that can reach each other.
- Only the total turn modulo `k` matters.
- One lane can be used in many rounds.

> **Note:** A round may repeat lanes, so we cannot list the rounds. We need a test that looks at each lane once.

## Coming Up With The Solution

### Example 1: a loop with a shortcut

Take `k` = 10 and a loop 1, 2, 3, 1 with turns 4, 6 and 0: the total is 10, so it is fine. Give marks 0, 4 and 0 to the stalls. A shortcut from 1 to 3 with turn 0 agrees, but a shortcut with turn 1 does not.

**Why this example?** The loop alone is safe. One extra lane changes the answer for all three stalls.

### Brute force

From every stall, search pairs of stall and mark. With `k` up to a billion and 30000 stalls this is hopeless.

### Optimal

Find the strongly connected components. Inside one component, pick any tree and give each stall a mark so that every tree lane agrees. If all other inside lanes agree too, every closed walk adds up to 0 modulo `k`, because the differences cancel. If one lane disagrees, there are two closed walks through it and the tree that differ by a non-zero amount, so one of them is non-zero, and every stall of the component can include it. So the whole component counts.

## Writing The Solution

Read the input, call `countStalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:embroidery-cart-round-trip-spo-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: counting only the stalls on the disagreeing lane, or forgetting that a lane between two components is never part of a round.

**In a strongly connected graph, one clashing edge spoils every vertex.**
