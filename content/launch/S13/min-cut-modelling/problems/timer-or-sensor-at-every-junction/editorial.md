## Problem

**Give every junction a timer or a sensor so that prices plus fines are as small as possible.**

```text
Input       Output
5 5         15
3 8 2 9 4
7 2 6 3 5
1 2 1 4
2 3 1 3
1 3 0 5
3 4 1 2
4 5 0 6
```

The choice timer, sensor, timer, sensor, sensor costs 3 + 2 + 2 + 3 + 5 = 15 and breaks no wish. The five cheapest prices add up to 14, but they break road 4-5, whose fine is 6.

## Understand The Problem

- A road's fine is paid once, whatever its two ends cost.
- A road of kind `0` fines different ends. A road of kind `1` fines equal ends.
- Junctions can form several connected parts, and each part has its own marks.

> **Note:** The promise about loops is what makes the marks possible. Without it the problem would be far harder.

## Coming Up With The Solution

### Example 1: three junctions in a line

Take the prices timer 1, 6, 1 and sensor 6, 1, 6, with two kind 1 roads of fine 4: 1-2 and 2-3. Junction 2 gets mark 1, so its prices swap to 1 and 6. Now all three junctions prefer the same side at price 1 each, and no road is cut. The total is 3.

**Why this example?** After the swap the preferred sides agree, which was hidden in the original names.

### Brute force

Trying all choices takes `2^n` rounds. With 500 junctions that never ends.

### Optimal

A minimum cut charges an edge when its ends are on different sides. Kind 0 fits this. For kind 1, give the two ends opposite marks and read "side A" at a marked junction as "sensor". Then both kinds of road charge exactly when cut. Connect the source with the price of the other side, the sink with the price of this side, and each road in both directions with `w`.

## Writing The Solution

Read the input, call `cheapestSignals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:timer-or-sensor-at-every-junct-run]]

The time complexity is O(n^2 · m) worst case for Dinic, far less in practice and the extra space is O(n + m).

Common mistake: marking only from junction 1. Other connected parts keep wrong marks.

**Rename the labels until every fine is a cut edge.**
