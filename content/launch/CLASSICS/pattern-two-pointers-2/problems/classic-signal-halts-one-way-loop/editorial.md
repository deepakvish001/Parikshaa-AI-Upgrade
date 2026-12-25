## Problem

**Decide whether some starting halt leads to a loop of more than one halt where all boards have one sign.**

```text
Input          Output
1              YES
6
1 1 -2 2 3 4
```

From halt 3 the board `+2` goes to halt 5, and the board `+4` at halt 5 goes five plus four, which is nine, that is halt 3 again. Both boards are positive and there are two halts, so the answer is `YES`.

## Understand The Problem

- The move from halt `i` is `(i + s) mod n`, also for negative `s`.
- A halt that sends the trolley to itself is a loop of one, which does not count.
- The loop may be reached after a tail of any signs.

> **Note:** In C, C++, Java and JavaScript the plain remainder of a negative number is negative, so add `n` before using it.

## Coming Up With The Solution

### Example 1: three halts

Take boards 1, 1, -2. From halt 0 the trolley goes to 1, then to 2. The board at 2 is negative and sends it to halt 0, but the signs differ, so the walk breaks. Every walk breaks like this, so the answer is NO.

**Why this example?** The trolley does come back to halt 0, yet it turned around. It shows that returning alone is not enough.

### Brute force

From every halt, write down the halts visited until one repeats. Then check the loop. With 100000 halts this takes about 5 billion steps.

### Optimal

Each halt has one next halt, so a walk ends in a loop. Use slow and fast pointers that move one and two boards. Treat a sign change or a self-move as a dead end. If they meet, the loop is good. If the walk dies, no halt on it can reach a good loop, so set them to 0 and never walk them again. Each halt is handled a few times only, and no extra array is needed.

## Writing The Solution

Read the input, call `hasOneWayLoop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-signal-halts-one-way-l-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting the sign check or the loop of length one. Both give a YES that should be NO.

**With one next step per cell, slow and fast pointers find loops with no extra memory.**
