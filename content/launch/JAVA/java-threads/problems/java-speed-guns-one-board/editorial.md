## Problem

**How do several threads keep the largest speed on one board without a lock?**

```text
Input             Output
4                 120
1 120             150
2 3 135 150 128   0
3                 99
2 2 99 98
```

The single report puts 120 on the board. Of 135, 150 and 128 the largest is 150, whoever writes first. After the reset the rush of 99 and 98 leaves 99.

## Understand The Problem

- Only the largest value is asked for, so the answer does not depend on the order of the guns.
- The pause between reading and writing makes sure that all guns of a rush read the same old value.

> **Note:** each single call of `AtomicInteger` is safe, but two calls in a row are not one step.

## Coming Up With The Solution

### Example 1: two guns at once

The board shows 100. Guns with 130 and 120 both read 100. The one with 120 writes first. Then 130 tries `compareAndSet(100, 130)`, which fails because the board holds 120. It reads again, sees that 130 is still larger, and writes it.

**Why this example?** a failed attempt must be repeated, not forgotten.

### Brute force

Store all speeds and search them for the largest. It is correct, but with 60000 reports the searching alone is billions of steps.

### Optimal

Read the value into `old`. If the speed is not larger, return. Otherwise call `compareAndSet(old, speed)`, which changes the board only if it still holds `old`. If it returns false, some other thread changed the board, so start the loop again. Every failure means that another thread made progress, so the loop ends.

## Writing The Solution

Make one `SpeedBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing with `set` after a `get`, or calling `compareAndSet` once and ignoring the result.

**Read, decide, compare-and-set, and try again if it failed.**
