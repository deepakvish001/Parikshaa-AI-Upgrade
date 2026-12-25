## Problem

**Find the first minute at which Kabir can stand at the current boarding gate although he has to walk every minute.**

```text
Input        Output
4 3 3 1 10   2
1 2
2 3
3 4
0 4
2 3
6 2
```

Gate 4 is shown only during minutes 0 and 1, too early for a walk of 3. Gate 3 is shown from minute 2, and Kabir reaches it exactly then.

## Understand The Problem

- Kabir moves every minute, so he can never wait at a gate.
- Going to a neighbour and back costs 2 minutes and returns him to the same gate.
- Each announcement is a window of minutes with one gate.

> **Note:** A walk of the other parity exists only if the terminal has a loop with an odd number of walkways, and it may be long.

## Coming Up With The Solution

### Example 1: a line of three gates

Take gates 1, 2, 3 in a line and start at gate 1. He can be at gate 1 at minutes 0, 2, 4 and so on, and at gate 2 at minutes 1, 3, 5. If gate 1 is announced for minute 1 only, he misses it, although he started there.

**Why this example?** It shows that a short distance does not mean you can be there at the wanted minute.

### Brute force

Keep the set of gates where he can be and move it forward minute by minute. With a million minutes and 40000 walkways this is about 40 billion steps.

### Optimal

Make two copies of every gate, one for even minutes and one for odd minutes, and run BFS from `(s, even)`. It gives the first even and first odd minute for every gate. Any later minute of the same parity is also possible, because he can walk back and forth. For each announcement and parity take the larger of the BFS value and the window start, fix the parity by adding 1 if needed, and check that it is still inside the window and not after `E`. The first announcement with a hit gives the answer.

## Writing The Solution

Read the input, call `earliestBoarding`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gate-changes-while-you-walk-run]]

The time complexity is O(n + m + k) and the extra space is O(n + m).

Common mistake: treating the problem like normal shortest paths and letting Kabir wait at the gate.

**When you cannot stand still, remember the parity of the time.**
