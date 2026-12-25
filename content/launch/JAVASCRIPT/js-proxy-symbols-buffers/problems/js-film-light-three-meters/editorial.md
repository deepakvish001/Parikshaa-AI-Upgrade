## Problem

**Which class keeps three small meters for every lamp, each with its own way of handling numbers that do not fit?**

```text
Input        Output
2 3          255 44 44
SET 1 300    155 200 -56
ADD 1 -100   3 2 2
SET 2 2.75
```

`300` does not fit in any meter. The dimmer stops at `255`, the counter and the trim drop one full turn of `256` and keep `44`. Taking `100` away starts from these kept values, not from `300`.

## Understand The Problem

- Every meter adds to what it kept, so the three drift apart.
- A fraction is rounded by one meter and cut by the other two.

> **Note:** cutting toward zero makes `-2.75` into `-2`, not `-3`.

## Coming Up With The Solution

### Example 1: a lamp that overflows

Take one lamp and `SET 250`. All three see `250`: the dimmer and counter keep it, the trim keeps `-6`. Then `ADD 10` gives `260`, `260` and `4`. The dimmer keeps `255`, the counter `4`, the trim `4`.

**Why this example?** the same command leaves three different numbers, and the next one starts from them.

### Brute force

Use plain arrays and write the rules yourself: `Math.min` and `Math.max` for stopping, your own half-to-even rounding, `Math.trunc` and a double remainder for wrapping. It is fast enough, but each rule has a trap, such as `%` giving negative results.

### Optimal

A typed array slot converts whatever you write into it. `Uint8ClampedArray` stops and rounds half to even. `Uint8Array` and `Int8Array` cut toward zero and wrap. So hold one array of each kind with length `n`, and let `set` assign and `add` use `+=`. The `+=` reads the kept value, adds, and converts again.

## Writing The Solution

Make one `LightBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n) and the extra space is O(n).

Common mistake: using `Math.round` for the dimmer, which sends `2.5` to `3` while the clamped array keeps `2`.

**The kind of the array is the rule for every write into it.**
