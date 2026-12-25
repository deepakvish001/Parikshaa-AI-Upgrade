## Problem

**Find the fewest slides that turn the tray into 1 2 3 over 4 5 0, or say it is impossible.**

```text
Input   Output
1 2 3   1
4 0 5
```

The empty slot is between 4 and 5. Sliding 5 left puts 5 in the middle and the empty slot at the end.

## Understand The Problem

- A state is the whole tray, not one coupon.
- A slide swaps 0 with a slot that touches it.
- The last slot of the top row and the first slot of the bottom row do not touch.

> **Note:** There are only 720 ways to fill six slots with these values, so visiting all of them is cheap.

## Coming Up With The Solution

### Example 1: an order that cannot be fixed

Take the tray 1 2 3 over 5 4 0. Only two coupons are swapped. Every slide changes the trays in a fixed pattern that keeps this kind of swap, so the search visits all 360 trays it can reach and never meets the target. The answer is -1.

**Why this example?** A search must be able to say no, and it does that when the queue runs out.

### Brute force

Build all 720 trays and keep improving each distance from the target until nothing changes. It is correct, but it sweeps the whole list many times, and most sweeps change very little.

### Optimal

Treat every tray as a node and every slide as an edge. Write a tray as a string of 6 digits, so it can be stored in a set. Run breadth-first search from the start: find the 0, swap it with each touching slot, and add new trays to the queue. The first time the target comes out, its depth is the answer. If the queue empties, print -1. An interviewer may next ask for a parity test that detects -1 early, or a bigger board, where a heuristic search is used.

## Writing The Solution

Read the input, call `fewestSlides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-tray-six-tiles-sl-run]]

The time complexity is O(720 · 6) and the extra space is O(720).

Common mistake: swapping the 0 with the slot just before or after it in the string, even across the row end.

**A puzzle is a graph: the whole position is a node and a move is an edge.**
