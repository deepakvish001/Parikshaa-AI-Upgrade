## Problem

**After miners join on routes and in whole parts, find the cave with the least total walk.**

```text
Input     Output
5 6       2
1 1 2 2   1
1 4 5 3   2
3
2 3 9
3
2 1 1
3
```

In the second question 9 of the 18 miners are in the part below cave 2. That is exactly half, so moving from cave 1 to cave 2 saves nothing, and cave 1 wins the tie.

## Understand The Problem

- A line of kind 1 adds to a route, a line of kind 2 adds to a whole part.
- The number of miners can pass 10^14.
- With no miners the answer is cave 1.

> **Note:** Only the miners in the parts matter, never the real total walk.

## Coming Up With The Solution

### Example 1: a line of four caves

Caves 1, 2, 3, 4 form a line with 2, 0, 1, 4 miners. The total is 7. The parts hold 7, 5, 5 and 4, and all are more than 3.5. So the answer is cave 4: its cost is 6 + 1 = 7, and cave 3 costs 4 + 4 = 8.

**Why this example?** It shows that we go down as long as the part keeps more than half, even past an empty cave.

### Brute force

Try all caves and add up all walks. For 50000 caves this is billions of steps for one question.

### Optimal

Moving the room down into cave `c` saves one tunnel for each miner below `c` and costs one for each other miner. So go down while the part has more than half. Number the caves in walk order with the heavy child first: routes are O(log n) blocks and each part is one block. A Fenwick pair adds to blocks and gives prefix sums. The part of the answer has more than half, so the middle miner of the order is inside it. Find him by walking down the Fenwick tree. From his cave jump over chains whose head has too few, then search inside the chain.

## Writing The Solution

Read the input, call `lampRoom`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lamp-room-nearest-to-all-miner-run]]

The time complexity is O((n + q) · log² n) and the extra space is O(n).

Common mistake: going down only into the child with the most caves. The miners decide, not the caves.

**A block with more than half of the weight always holds the middle unit, so the middle shows where to look.**
