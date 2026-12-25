## Problem

**How can a generator keep the total of one donation tin and change it with every value it is sent?**

```text
Input   Output
1 5     40
100     70
1 40    40
1 30    90
1 0     full 3
1 50
1 10
```

The calls add 40 and 30, the zero removes the 30, then 50 makes 90 and 10 makes exactly 100, so the generator returns the 3 donations left.

## Understand The Problem

- Each tin is its own generator object with its own local variables.
- `0` removes the latest donation still inside, so the order of donations matters.
- Reaching the goal exactly is enough.

> **Note:** after a generator has returned, `next` gives `done` with no value.

## Coming Up With The Solution

### Example 1: a gift taken back

Goal 20. The first `next` runs to `yield 0` and waits. `next(8)` makes `x` equal 8: it is pushed and 8 is yielded. `next(0)` pops the 8 and yields 0. `next(25)` pushes 25; the total passes 20, the loop ends and the generator returns 1.

**Why this example?** every value arrives at the same `yield`, and the stack decides what is left.

### Brute force

Keep a list per tin and add it up again after each call. With one tin and 20000 donations that is about 2 · 10^8 additions, all of them repeated work.

### Optimal

Put one `yield total` inside `while (total < goal)`. The value of that expression is what the next call sends, so the loop body handles it, and the next `yield` reports the new total. A local array used as a stack and a number for the total give constant work for each call, and every tin has its own pair.

## Writing The Solution

Read the input, call `donationTin`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: writing one `yield` to read and another to report; then values are lost.

**One `yield` in a loop can both report and listen.**
