## Problem

**Find what the lamp shows now and the fewest switch flips that change it.**

```text
Input     Output
5         0 1
1 1 2 2
OA000
```

Every switch is off, so part 2 and part 1 give 0. Part 1 needs only one input to be 1, and switch 3 can do that with a single flip.

## Understand The Problem

- Only switches can be flipped, boxes cannot change their kind.
- A switch is exactly a part with nothing feeding it.
- The lamp value is the value of part 1.

> **Note:** Each part feeds only one box, so flips made under one input never disturb another input.

## Coming Up With The Solution

### Example 1: an A box over two O boxes

An A box has two O boxes, each with two switches that are off. To show 1, both O boxes must give 1. Each needs one flip, so the box needs 2 flips. To show 0 it needs nothing.

**Why this example?** It shows that an A box adds costs, while an O box takes the smallest one.

### Brute force

Try every set of switches to flip and recompute the lamp. With 20 switches there are already a million sets, and here there can be many thousands.

### Optimal

Compute two numbers for every part: `zero`, the fewest flips to make it give 0, and `one`, to give 1. A switch that is off has `zero = 0` and `one = 1`; a switch that is on is the reverse. For an A box, giving 1 needs all inputs at 1, so add their `one`; giving 0 needs one input at 0, so take the smallest `zero`. An O box is the mirror of this. Since `up[i] < i`, one pass from n down to 1 is enough.

## Writing The Solution

Read the input, call `fewestSwitches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:factory-alarm-lamp-fewest-swit-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting one flip for every wrong input, when that input is a box that may need several.

**In a tree of choices, keep the price of each possible value and combine upwards.**
