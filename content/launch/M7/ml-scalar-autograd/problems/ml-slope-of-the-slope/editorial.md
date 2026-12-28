## Problem

**For a recorded program find its value, its slopes and how fast those slopes change along one direction.**

```text
Input     Output
1         18.000000
2 4       12.000000 9.000000
leaf 3    16.000000 6.000000
leaf 2
pow 0 2
mul 2 1
1 2
```

The slopes 2xy and x squared are 12 and 9. Moving along (1, 2) changes the first by 4 + 12 = 16 and the second by 6.

## Understand The Problem

- The first line is `f`, the last node of the tape.
- The direction does not change the slopes in the second line; it only weighs the bends in the third.
- Later leaves are constants and are not printed.

> **Note:** Optimizers that look at the bend of the loss use this product, because the full table of a model with a million weights has a million million places.

## Coming Up With The Solution

### Example 1: a cube

Let f be x cubed with x = 2 and d = 1. The push of the power writes the slope as 3 times x squared, value 12, and this entry knows its parent x. Settling it gives 6x = 12.

**Why this example?** One input keeps the ledger short, and still the slope is seen as a result made from x.

### Brute force

Carry the value, two rates and the rate of the rate through the tape, once for each input. That is right, but 400 inputs mean 400 walks over 4000 nodes.

### Optimal

When a push works with entries, every slope is on the ledger with its history. Since the direction is fixed, the sum of slope times `d` is one number, and its slopes are the wanted bends. So two settlings do it, for any count of inputs. In between take the first slopes out and wipe everything under both results.

## Writing The Solution

Read the input, call `bend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: Writing `out.value` in the push of tanh. The first slopes come out right, but the local slope looks like a constant and a part of the bend is lost.

**If a slope is made on the ledger, it can be asked for its own slope.**
