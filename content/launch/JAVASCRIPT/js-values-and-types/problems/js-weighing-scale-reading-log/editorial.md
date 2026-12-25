## Problem

**How many readings are broken, how many are a negative zero, and how often does the value on the display change?**

```text
Input               Output
6                   2 2 3
5 NaN NaN 0 -0 -0
```

In the first sample the two NaN next to each other are one value, so no change is counted between them. The last two readings are both -0, so again no change. The other three steps change the value.

## Understand The Problem

- The words `NaN` and `-0` really become the numbers `NaN` and `-0` inside the program.
- A change is judged between neighbours only, not against the first reading.

> **Note:** `0` and `-0` print alike in many places, so printing them will not show you the difference.

## Coming Up With The Solution

### Example 1: a jumpy scale

Take the readings -0, 0, NaN, NaN. The first one is a negative zero. From -0 to 0 is a change, because the sign differs. From 0 to NaN is a change. From NaN to NaN is not. So there are two NaN readings, one -0 reading and two changes.

**Why this example?** it has both special values next to each other, where the usual comparison gives the wrong answer twice.

### Brute force

Test a NaN with `x !== x` and a negative zero with `x === 0 && 1 / x < 0`, then write your own sameness test from the two. It works in one pass, but it is easy to forget a case.

### Optimal

`Number.isNaN(x)` finds the broken readings. `Object.is(x, -0)` is true for a negative zero only. For a change, ask `!Object.is(current, previous)`: it already treats two NaN as one value and separates the two zeros. All three counts fit in one pass.

## Writing The Solution

Read the input, call `scaleReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: comparing with `===` or `!==`, which says NaN differs from itself and that -0 is equal to 0.

**When NaN or the sign of zero matters, reach for Object.is.**
