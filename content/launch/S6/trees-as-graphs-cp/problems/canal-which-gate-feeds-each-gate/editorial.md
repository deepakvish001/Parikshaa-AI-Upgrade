## Problem

**For each gate, name the gate just before it on the way from gate 1.**

```text
Input   Output
6       0 3 1 5 1 3
3 1
2 3
1 5
4 5
6 3
```

The channels 3-1 and 1-5 touch gate 1, so 1 feeds 3 and 5. The other channels then point outward from 3 and 5.

## Understand The Problem

- A channel is only a connection; the order of its two numbers means nothing.
- There is exactly one route from gate 1 to any gate, so each gate has one feeder.
- Gate 1 gets `0`.

> **Note:** With `n - 1` channels and everything joined, there are no loops.

## Coming Up With The Solution

### Example 1: a channel written backwards

Take 4 gates with channels 3-2, 2-1 and 4-3. Start at 1: its neighbour is 2, so 1 feeds 2. From 2 the neighbours are 3 and 1; skip 1, so 2 feeds 3. From 3, skip 2, and 3 feeds 4.

**Why this example?** Every pair is written with the far gate first, so trusting the written order gives nonsense.

### Brute force

Keep a set of known gates and sweep all channels again and again until every gate is known. In the worst order each sweep learns only one gate, which is about n squared steps.

### Optimal

Build a list of neighbours for every gate. Visit gate 1, then its neighbours, then theirs. When you go from gate `x` to a neighbour `y` that is not the feeder of `x`, record that `x` feeds `y`. Each channel is looked at twice.

## Writing The Solution

Read the input, call `feeders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canal-which-gate-feeds-each-ga-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking the smaller number, or the first number, as the feeder.

**An unordered edge gets its direction only from where you start walking.**
