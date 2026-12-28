## Problem

**Give every floating lamp its ghat, when only a few lamps are marked and each ghat's lamps form one bent stream.**

```text
Input              Output
1                  1 1 1 0 0 0 1 0 0 1 0 1
9001 0 2 1 6 0
-1.241 -0.396 -1
-0.888 -0.533 -1
-1.427 -0.153 -1
-1.060 0.981 -1
-0.375 0.408 -1
-0.168 0.199 -1
-2.038 0.506 -1
-0.531 0.520 0
-0.815 0.758 -1
-1.645 0.050 1
-1.168 1.187 -1
-1.393 -0.240 -1
```

The streams of the easy case are short straight rows. Each lamp gets the mark that lies in its own row.

## Understand The Problem

- A mark far away along the same stream counts more than a near mark of another stream.
- The lamps without marks show the shape of the streams, so they carry the most information.
- Blown-away lamps can stand between two streams like a false bridge.

> **Note:** Adding plain step lengths does not help. By the triangle rule the straight jump is never longer than any walk, so the nearest mark would win again.

## Coming Up With The Solution

### Example 1: four lamps in a row

Mark A is at 0, lamps are at 1, 2 and 3, and mark B is at 5 on another stream. Lamp 3 is 3 away from A and 2 away from B. With fifth powers the walk from A costs 1 + 1 + 1 = 3, and the jump from B costs 32. Lamp 3 goes to A.

**Why this example?** It shows how a power turns three short steps into a bargain.

### Brute force

Grow the names: always join the unnamed lamp nearest to a named one. This looks only at the longest step of a walk. It works well, but a single stray lamp can open a bridge.

### Optimal

Give a step the cost length to the power 5. A long jump costs far more than many short steps, yet every step still counts a little, which makes narrow bridges less tempting. Start Dijkstra's search from all marks with cost 0. Always fix the cheapest waiting lamp and pass its name on where the walk through it is cheaper. With NumPy each round is one array step.

## Writing The Solution

Read the input, call `trace_lamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: Letting names pass within a wide circle of neighbours. It soon reaches across the water into the next stream.

**Labels are few, but the shape of the data is free.**
