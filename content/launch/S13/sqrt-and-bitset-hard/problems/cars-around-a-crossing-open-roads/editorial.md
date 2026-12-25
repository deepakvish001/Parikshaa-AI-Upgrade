## Problem

**Signals add cars at all neighbours of a crossing, roads open and close, and each question asks the total over all neighbours.**

```text
Input   Output
4 3 7   5
1 2     6
2 3     11
3 4
1 2 5
2 4
3 2
1 2 1
2 2
3 2
2 2
```

After the first signal, crossings 1 and 3 have 5 cars, so crossing 4 sees 5. With road 2 closed, crossing 1 gets 1 more and crossing 2 sees 6. With road 2 open, it sees 6 + 5 = 11.

## Understand The Problem

- Cars stay where they are, also when a road closes.
- A signal uses the roads that are open at that moment, and a question too.
- One event may touch 50000 crossings, but only few crossings are that big.

> **Note:** Call a crossing busy if more than 400 roads are listed for it. There are at most 250 of them, and closed roads do not change this.

## Coming Up With The Solution

### Example 1: two busy crossings

Busy crossings A and B have 500 quiet crossings in common. A sends 3 cars on each road. We only note 3 for A. A question at B adds 3 · 500 = 1500 at once. If a road from A to quiet c closes, we write 3 cars at c and there are 499 common ways.

**Why this example?** The answer stays 1500: 499 · 3 from the note and 3 real cars at c.

### Brute force

Walk over all open roads for each event. At one crossing with 50000 roads and 70000 events, these are 3.5 billion steps.

### Optimal

A busy crossing notes the cars it has sent, a quiet one adds them to its neighbours. Busy crossings always get their true cars, there are few of them. For each crossing keep `ways`, the number of quiet crossings between it and each busy one. For each busy crossing keep `held`, the written cars at its quiet neighbours. A question adds `held` or a short walk, the notes times `ways`, and the busy neighbours. A road that closes at a busy crossing first turns its note into real cars at the quiet end, and `held` of all busy neighbours grows. Opening does the opposite.

## Writing The Solution

Read the input, call `carsAround`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cars-around-a-crossing-open-ro-run]]

The time complexity is O((m + q) · √m) and the extra space is O(n · √m).

Common mistake: forgetting the other busy crossings around the quiet end when the note becomes real.

**Split by size not only the asked node, but also the node in the middle.**
