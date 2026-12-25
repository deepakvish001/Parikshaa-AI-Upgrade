## Problem

**For each `k`, name the `k`-th porter to step off and the second.**

```text
Input    Output
3 10 3   1 3
7 2 5    3 5
EWE      2 12
1 2 3
```

With `L = 10`, the porters at 7 and 5 walk east, and the porter at 2 walks west. If they walk through each other, the seconds are 3, 5 and 12. The porters never swap places, so the one at 7 leaves first, then the one at 5, then the one at 2.

## Understand The Problem

- `pos[i]` is measured from the wall, and the only way out is at `L`.
- `dir` gives the first direction only. Meetings and the wall change it.
- A question `k` counts the porters in the order they step off.

> **Note:** The bridge can be very long, so moving second by second is hopeless.

## Coming Up With The Solution

### Example 1: two porters facing each other

Take `L = 8`, porters at 3 (east) and 5 (west). They meet at 4 after 1 second and turn back. The porter from 5 goes east again and leaves at second 5. The porter from 3 walks to the wall and returns, leaving at second 13.

**Why this example?** Each porter turns, yet the seconds 5 and 13 are exactly those of two walkers passing through.

### Brute force

Move every porter step by step and turn those who meet. With `L` near 1000000000 this needs billions of steps.

### Optimal

When two porters turn back, it looks the same as two walkers passing through with names swapped. So the set of leaving seconds is easy: `L - pos` for east, and `L + pos` for west, because of the wall. Names are different: real porters cannot cross, so their order stays, and only the easternmost one can reach `L`. Sort the seconds upward and the porters from east to west, then pair them.

## Writing The Solution

Read the input, call `leaveOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porters-closed-end-footbridge-run]]

The time complexity is O((n + q) + n log n) and the extra space is O(n).

Common mistake: keeping each porter's own walk after swapping is allowed. The seconds are right, but the names are wrong.

**When equal walkers bounce, swap the names to get the times, and keep the order to get the names.**
