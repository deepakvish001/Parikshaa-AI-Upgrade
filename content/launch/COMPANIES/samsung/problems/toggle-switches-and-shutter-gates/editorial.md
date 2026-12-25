## Problem

**Find the fewest steps from S to E when switches flip gates, or -1.**

```text
Input   Output
1 5     5
aSA.E
```

The guard first steps left onto switch a, so gate A opens. Then four steps to the right pass the start, the gate and the floor to the exit.

## Understand The Problem

- Every entry to a switch flips its gates, also a second entry.
- A gate is checked when you step into it, with the gates as they are now.
- The answer counts steps, not cells.

> **Note:** Because switches close gates again, you cannot just collect them like keys. Walking over one twice undoes it.

## Coming Up With The Solution

### Example 1: a switch in a side room

Take the row `S a . A E`. Stepping right onto a opens A. Two more steps reach the gate, and one more reaches the exit: 4 steps in all.

**Why this example?** It shows one switch used once on the way, the simplest case before thinking about flipping twice.

### Brute force

Keep a distance for every state and pass over all of them until nothing improves. It is right, but a long winding mall needs thousands of passes over 160000 states.

### Optimal

A state is the cell plus a 4-bit mask of open gates. From each state try four neighbours. Skip walls and gates whose bit is 0. If the neighbour is a switch, XOR its bit. Every move costs 1, so breadth first search reaches each state first by its shortest walk.

## Writing The Solution

Read the input, call `fewestSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:toggle-switches-and-shutter-ga-run]]

The time complexity is O(R · C · 16) and the extra space is O(R · C · 16).

Common mistake: using OR for a switch, or marking a cell visited without the mask. Both give wrong answers on maps where you must return.

**Put everything that changes what you can do into the state.**
