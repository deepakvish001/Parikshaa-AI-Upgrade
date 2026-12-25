## Problem

**Find the fewest lines missing from a register that must alternate between out and in.**

```text
Input   Output
IOOI    2
```

In `IOOI` the first letter is wrong for a student who is inside, and the two `O` in a row need an `I` between them.

## Understand The Problem

- `O` means Ravi went out, `I` means he came in.
- He is inside before the first line and after the last one.
- Lines that are written are never wrong.

> **Note:** A true register always reads `OIOIOI...` and ends with `I`, or is empty.

## Coming Up With The Solution

### Example 1: three lines

Take `OOI`. The first `O` fits. The second `O` finds him already outside, so one `I` is added. The `I` then fits and he ends inside. The answer is 1.

**Why this example?** It shows that one gap fixes one repeat.

### Brute force

Keep the cheapest repair for each of the two places Ravi can be in. It is also linear, but needs more care.

### Optimal

Remember where Ravi is. If a line says `I` while he is inside, or `O` while he is outside, one line was missed before it; add 1. In every case the written line tells us where he is now. After the last line, add 1 if he is outside. No answer can be smaller, because each of these places needs its own added line.

## Writing The Solution

Read the input, call `missingLines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-gate-register-missing-l-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: only comparing the number of `O` and `I`, which misses a wrong order.

**Follow the state, and fix it only where it breaks.**
