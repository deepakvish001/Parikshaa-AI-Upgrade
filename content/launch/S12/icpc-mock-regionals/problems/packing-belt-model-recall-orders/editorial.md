## Problem

**Follow a line of parts where parts are added at the back, taken from either end, and recalled by model.**

```text
Input   Output
8       2 -1 2
1 5
1 7
1 5
4 5
2 0
3 0
1 5
1 9
```

Parts 1 and 3 are model 5, so the recall removes them. Only part 2 is left for the packer. The two parts put afterwards, numbers 4 and 5, are still there at the end.

## Understand The Problem

- A part's number tells when it was put on the belt.
- A recall touches only parts already there.
- The last number in the output counts live parts only.

> **Note:** A recalled part that sits in the middle does nothing until it reaches an end.

## Coming Up With The Solution

### Example 1: a recall that hits the back

Put models 1, 2, 2, then recall model 2. The live count drops from 3 to 1. Now the inspector looks at the back: part 3 has number 3, which is not larger than the recall mark 3, so it is thrown away. Part 2 goes the same way. Part 1 is alive and is handed over.

**Why this example?** It shows that one take may throw away several dead parts, but each part is thrown away only once.

### Brute force

Keep a plain list and filter it at every recall. With 50000 parts and 50000 recalls that is about 2.5 billion steps.

### Optimal

Keep for each model the number of the newest part at its latest recall. A part is dead when its number is at most that mark. Keep the belt as an array with a head index, so both ends are cheap. When taking, throw dead parts away until a live one appears. Keep a live count for each model and a total; a recall subtracts the model's count. Every part enters once and leaves once, so the total time is linear.

## Writing The Solution

Read the input, call `serveBelt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:packing-belt-model-recall-orde-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: marking the model as recalled with a yes or no flag. Then parts of that model that arrive later look dead too.

**When removing from the middle is costly, mark it and clean up at the ends.**
