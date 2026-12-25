## Problem

**Find the most minutes Bhola can wait and still leave through the gate.**

```text
Input      Output
2 8        2
S..E....
#######F
```

The fire needs 5 minutes to the gate and Bhola needs 3. A wait of 2 makes him arrive together with the fire, which the gate allows.

## Understand The Problem

- The fire starts from every `F` at once.
- On the way Bhola must be strictly ahead of the fire; at `E` a tie is enough.
- `-1` and `1000000000` mean never and any wait.

> **Note:** The fire never moves slower than one cell a minute, so this bounds the gap from both sides.

## Coming Up With The Solution

### Example 1: a lane with the fire behind Bhola

Take `E..S...F`. The fire needs 7 minutes to the gate, Bhola needs 3, so the gap is 4. But after waiting 4 minutes the fire is already at `S`, so the answer is 3.

**Why this example?** It shows that the gap itself can fail, even though the gate looks fine.

### Brute force

Try every wait from 0 and play the whole scene minute by minute. One play visits all cells many times, and there can be tens of thousands of waits.

### Optimal

Run BFS from all fire cells together, and BFS from `S`. Let the gap be fire time minus walking distance at `E`. A larger wait cannot work. A wait of one less than the gap always works on a shortest path, because the fire time changes by at most 1 between neighbours, so every cell on the path stays ahead. So only the gap itself needs a test: a BFS from `S` that starts at that minute and enters a cell only before the fire.

## Writing The Solution

Read the input, call `longestWait`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-village-fire-longest-w-run]]

The time complexity is O(R · C) and the extra space is O(R · C).

Common mistake: deciding from the gate or its neighbour alone. The fire may be catching up from behind, near the start.

**When an answer can only be one of two values, compute the bound and test it once.**
