## Problem

**Run the switch commands and answer the questions about the row.**

```text
Input   Output
4 8     1
on 2    3
count   2
flip    1
count   0
off 1
count
any
all
```

Light 2 goes on, so the count is 1. The flip makes it 3. Light 1 goes off, so 2 are on: `any` says 1 and `all` says 0.

## Understand The Problem

- Lights are numbered from 1 and all start off.
- `on`, `off` and `flip` print nothing.
- `all`, `any` and `count` each print one number.

> **Note:** A command that asks for the state a light already has must not change the count.

## Coming Up With The Solution

### Example 1: a flip between two commands

Take 5 lights. Switch on light 5: the count is 1. Flip: lights 1 to 4 are on and the count is 4. Switch on light 5 again: now it really changes, so the count is 5. Flip: everything is off and the count is 0.

**Why this example?** It shows that the same command can matter after a flip.

### Brute force

Keep every light and change all of them on each flip. A million lights and many thousands of flips are billions of steps.

### Optimal

Do not touch the lights on a flip. Keep a flag that says how to read them: a light is on when its stored value differs from the flag. A flip toggles the flag, and the count becomes n minus the count. For `on` and `off`, first read the real state. Only if it must change, store the value that reads correctly under the flag, and change the count by one. Then `all` is count equal to n, and `any` is count above 0.

## Writing The Solution

Read the input, call `flip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-switch-row-flip-all-run]]

The time complexity is O(1) per command, O(n + q) in all and the extra space is O(n).

Common mistake: storing 1 for `on` even when the flag is set. That value now reads as off.

**For a change to everything, store the change once and read through it.**
