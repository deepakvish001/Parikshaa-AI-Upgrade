## Problem

**Find the fewest button presses from floor s to floor t under the rules.**

```text
Input          Output
10 1 7 2 1 0   6
```

The straight route of three ups is banned, and six presses are the best with two downs added.

## Understand The Problem

- `u` and `d` are the fixed jumps of the two buttons.
- Closed floors cannot be stopped on but can be passed.
- No button may be used three times in a row; print `-1` if t is out of reach.

> **Note:** Two arrivals on one floor are different when their last presses differ.

## Coming Up With The Solution

### Example 1: why the history matters

Suppose you stand on floor 7 after up, up. Only down is open to you. Suppose you stand on floor 7 after down, up. Now both buttons are open. A search that remembers only the floor would treat these as equal.

**Why this example?** It shows the exact thing that breaks a plain search over floors.

### Brute force

Keep every state possible after p presses and build the next set from it, forgetting the old ones. On 100000 floors with an unreachable target this repeats tens of thousands of states hundreds of thousands of times.

### Optimal

A state is the floor, the last button and whether it has been used once or twice in a row. There are at most five such codes per floor, so about 500000 states. Breadth-first search from the start visits each state once. Skip a move that leaves the building, lands on a closed floor or makes a third press in a row. The first time floor t appears gives the fewest presses.

## Writing The Solution

Read the input, call `liftPresses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hospital-lift-no-third-same-pr-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: marking floors as visited instead of states.

**When a rule looks at your past moves, make that past part of the state.**
