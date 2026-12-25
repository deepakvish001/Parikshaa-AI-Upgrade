## Problem

**Count the moves of the lamp and find the longest run of one counter.**

```text
Input   Output
3 3     3 2
1 2 5
3 4 8
```

In order the calls are dosa, dosa, paratha, paratha, dosa, paratha. The counter changes 3 times, and the longest block of one counter has 2 calls.

## Understand The Problem

- Calls go by token number, not by the place in a list.
- A move is a pair of calls next to each other from different counters.
- A run is a block of calls from one counter with no other call inside it.

> **Note:** Gaps in the numbers do not matter. Only the order matters.

## Coming Up With The Solution

### Example 1: one long run at the end

Take dosa tokens 4 and 9, and paratha tokens 6, 11, 12, 15. The calls are 4 (dosa), 6 (paratha), 9 (dosa), 11, 12, 15 (paratha). The lamp moves 3 times. The last three calls are a run of 3.

**Why this example?** The longest run is the final one. It is easy to lose if the run is compared only when the lamp moves.

### Brute force

Put all tokens in one list with their counter, sort it, and from every start walk while the counter is the same. That walk can cost about 10^10 steps.

### Optimal

Both lists are already sorted. Keep one index in each. The smaller of the two tokens is called next; when a list is finished, take from the other. If the counter is the same as before, add 1 to the run. If not, count a move and set the run to 1. Compare the run with the longest after every call.

## Writing The Solution

Read the input, call `lampReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-two-counters-token-lam-run]]

The time complexity is O(n + m) and the extra space is O(1).

Common mistake: keeping the tokens as text, so that "10" comes before "9".

**Two sorted lists become one with two indices.**
