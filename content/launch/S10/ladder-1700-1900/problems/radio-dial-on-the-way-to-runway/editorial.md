## Problem

**Reach junction `n` as fast as possible, counting both driving and turning the radio dial.**

```text
Input       Output
3 3 2 5 1   27
1 3 100 2
1 2 4 5
2 3 4 1
```

The route through junction 2 pays 15 to turn up, 4 to drive, 4 to turn down and 4 to drive.

## Understand The Problem

- What matters at a junction is also the channel on the dial.
- Turning is paid for every channel passed, with one price up and another down.
- You only need channels that some taxiway at that junction uses, plus `s` at junction 1.

> **Note:** Turning in two parts costs the same as turning once, so steps can be chained.

## Coming Up With The Solution

### Example 1: a slow taxiway that saves turning

Dial at 1, turning costs 10 a channel. From junction 1 to 2 there is a 1 second taxiway on channel 9 and a 30 second one on channel 2. Then junction 2 to 3 is on channel 2. The first way costs 81 plus 71, the second 40 plus 1, so the answer is 41.

**Why this example?** It shows that the fastest arrival at a junction is not always the best one.

### Brute force

Keep a time for every junction and dial position and relax again and again. It takes far too long with 30000 taxiways.

### Optimal

For each junction take the channels of its taxiways, sorted. Make one state for each. Join neighbouring states: going up costs the gap times `up`, going down the gap times `down`. A taxiway joins the states of its channel at both ends. Run Dijkstra from junction 1 at channel `s`. The first settled state at junction `n` is the answer. The number of states is at most about twice the number of taxiways.

## Writing The Solution

Read the input, call `fastestTaxi`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:radio-dial-on-the-way-to-runwa-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: keeping one best time for each junction.

**When a cost is a difference of values, link sorted neighbours and not every pair.**
