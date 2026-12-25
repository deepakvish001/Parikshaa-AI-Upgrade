## Problem

**Say whether some pair of brackets holds only one letter or only one more bracketed part.**

```text
Input       Output
((a+b))*c   yes
```

In `((a+b))*c` the inner pair has a `+`, so it does its job. The outer pair holds only that inner pair, so the answer is yes.

## Understand The Problem

- A useless pair has no operator standing directly inside it.
- An operator inside a smaller pair belongs to that smaller pair, not to the outer one.
- The `*` in the sample stands outside every bracket, so no pair owns it.

> **Note:** We judge only the two shapes of the statement. A pair like the one in `a+(b*c)` is kept.

## Coming Up With The Solution

### Example 1: two pairs side by side

Take `(a+b)*((c))`. The first `(` opens a flag, `+` sets it, and `)` finds it set. Then two brackets open two flags. The letter `c` sets nothing. The next `)` finds a flag that is still unset, so we stop with yes.

**Why this example?** The first pair is fine and the trouble comes later, so we cannot stop after the first pair.

### Brute force

Take any innermost pair, look for an operator inside, and replace the whole pair by one letter. Repeat. Every round scans and copies the line, so 100000 characters with thousands of pairs cost billions of steps.

### Optimal

Read the line once from left to right. For `(`, push a false flag. For an operator, set the flag on top, if there is one. For `)`, pop the flag. If it is false, the pair had no operator of its own, so the answer is yes. If the line ends without that, the answer is no. Letters need no work at all.

## Writing The Solution

Read the input, call `uselessPair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-library-fine-extra-bra-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking only for `((` and `))` in the text. In `((a+b)*(c+d))` both appear, yet every pair is needed.

**A pair of brackets earns its place only with an operator of its own.**
