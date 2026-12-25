## Problem

**Colour all m pegs with at most K turned presses of the stamp.**

```text
Input    Output
10 3 8   5
0 1 4    1 7 5 3 0
```

Turn 1 colours the pegs 1, 2, 5. Turn 7 colours 7, 8, 1. Turn 5 colours 5, 6, 9 and turn 3 colours 3, 4, 7. Turn 0 adds peg 0. That is 5 presses, and 8 are allowed.

## Understand The Problem

- The teeth can lie anywhere, so a turn rule that suits one stamp fails for another.
- `K` is not the smallest number of presses. It is a number that is always enough.
- Only the first press of a peg counts, later ones change nothing.

> **Note:** `ln n` in the limit is a sign: it comes from a chance that shrinks with every press.

## Coming Up With The Solution

### Example 1: m = 100, n = 10

`rounds` is 10 · ln 10 rounded up, so 24. A peg stays plain with chance 0.9^24, about 0.08. So we expect 8 plain pegs. With one press each this makes 32, and the limit is 35.

**Why this example?** Purely random presses would still leave 2 or 3 pegs plain on average after all 35.

### Brute force

Try every tooth on the first plain peg and step back. This is exponential in the number of presses.

### Optimal

A random turn colours a given peg with chance `n/m`. After `(m/n) · ln n` random presses a peg is plain with chance at most `1/n`, so on average at most `m/n` pegs are plain. Now stop using chance. Each plain peg gets one press that puts a tooth on it. The average total is at most `K`, so some choice of turns works, and in practice nearly every try does. If a try uses more than `K`, throw it away and take new turns. One try costs `(rounds + repairs) · n`, about `m · ln m`.

## Writing The Solution

Read the input, call `stampRing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-stamp-few-presses-run]]

The time complexity is O(m log m) expected and the extra space is O(m).

Common mistake: spending all `K` presses at random. The last few pegs are then found only by luck, and for large rings that luck never comes.

**Let chance do the bulk of the work and repair the small rest by hand.**
