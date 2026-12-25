## Problem

**Count the different rotations of the ticket that are bigger than the ticket itself.**

```text
Input   Output
5       3
23145
```

`23145` has five turns, all different. `31452`, `45231` and `52314` are bigger, so the answer is 3.

## Understand The Problem

- All numbers have `n` digits, so text order is number order.
- Zeros at the front are kept.
- A value is counted once however many places show it.

> **Note:** If turning by `i` places gives the ticket back, every later turn repeats an earlier one.

## Coming Up With The Solution

### Example 1: a ticket made of a repeated block

Take `121212`. Turning by 1 gives `212121`, which is bigger. Turning by 2 gives the ticket again. So the turns repeat from here, and the answer is 1, not 3.

**Why this example?** Counting places instead of values would give 3 here.

### Brute force

Build all `n` turns, put them in a set and compare. That is `n` strings of `n` digits, about 1.6·10^11 characters here.

### Optimal

Turn `i` is the piece of `s + s` that starts at `i` and has length `n`. The Z-array of `s + s` gives how many digits it shares with the ticket. If that is at least `n`, the turn equals the ticket: stop, since turns now repeat. Otherwise the next digit decides which number is bigger. Before the stop all turns are different, so each bigger one adds 1.

## Writing The Solution

Read the input, call `biggerRotations`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-drum-bigger-ticket-num-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `n` minus the longest border as the repeat length without checking that it divides `n`, as in `12121`.

**Doubling the string turns every rotation into a substring, and one Z-array compares them all.**
