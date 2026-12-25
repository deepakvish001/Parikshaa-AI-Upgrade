## Problem

**Find the smallest cost of a closed walk through all huts, and the number of plans with this cost.**

```text
Input   Output
2 3     8 3
*.*
...
1 4
1 1
1 1 1
```

Two walks there and back and one mix of a loop and a double walk cost 8, and nothing is cheaper. So the answer is `8 3`.

## Understand The Problem

- A plan is one number for each lane; the order of the walk does not matter.
- Lanes and crossings may be used again.
- With a single hut the empty plan is the only cheapest one.

> **Note:** Costs can pass 2^31, but the number of plans is taken modulo `1000000007`.

## Coming Up With The Solution

### Example 1: a middle crossing with three dead ends, each with a hut, all lanes of cost 5

The watchman visits the three huts one after another and returns to the middle each time. Every lane has the number 2, the middle has the sum 6, and the cost is 30.

**Why this example?** A single loop does not exist here, so a DP for simple loops finds nothing.

### Brute force

Try 0, 1 or 2 for each lane. A map of 25 by 5 has 220 lanes, so this never ends.

### Optimal

By Euler's theorem, numbers on the lanes belong to a round exactly when every crossing has an even sum and the used lanes are connected. If a number is 3 or more, taking away 2 keeps both, so a cheapest plan uses only 0, 1 and 2. Go through the crossings row by row. The border cuts `c + 1` lanes; for each keep its number and its group. At a crossing choose the numbers down and right with an even sum, not zero at a hut, and join the groups. A group may close only when no other lane is open and no hut is left. Keep the smallest cost and its ways for each border in a hash table.

## Writing The Solution

Read the input, call `watchmanRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mango-orchard-watchman-round-run]]

The time complexity is O(r · c · S), S is the number of border states (a few thousand for c = 5) and the extra space is O(S).

Common mistake: allowing only two or four lane ends at a crossing. Dead ends can need six or eight.

**Count lanes instead of steps, and a walk becomes a local rule plus connectivity.**
