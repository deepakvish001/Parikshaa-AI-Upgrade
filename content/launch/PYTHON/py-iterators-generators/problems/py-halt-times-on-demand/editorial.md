## Problem

**How do you give bus times one by one, reading each travel time only when it is needed?**

```text
Input      Output
300 3 3    300
20 15 40   radio 20
           320
           radio 15
           335
```

The first ask gives 300 without any message. The second reads 20 and gives 320, the third reads 15 and gives 335. Only three times were asked for, so 40 is never read.

## Understand The Problem

- The order of the `radio` lines and the times shows when each gap was read.
- `n` gaps make `n + 1` times.

> **Note:** asking once too often is normal and answers `over`.

## Coming Up With The Solution

### Example 1: one halt, three asks

Take `start = 50` and one gap, 7. The first ask runs the body up to the first `yield` and gets 50. The second ask goes on into the loop, reads 7 and yields 57. The third goes on, finds no gap, and the function ends, so the caller gets no value.

**Why this example?** each step shows where the function paused.

### Brute force

Compute every time into a list and hand them out. The numbers are right, but all radio messages are heard before the first answer.

### Optimal

A function with `yield` does not run when called; it gives a generator. Each `next` runs it up to the next `yield`. So yield `start` first, then write `for gap in gaps`, add the gap and yield. The loop takes one gap each time the generator is woken. When the loop ends, the function ends, and Python raises `StopIteration` for you.

## Writing The Solution

Read the input, call `halt_times`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: reading the next gap before the current `yield`, or calling `list(gaps)`. The totals are the same but the reading happens too early.

**A generator does the next piece of work only when you ask.**
