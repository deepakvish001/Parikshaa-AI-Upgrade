## Problem

**Build a plan from a list that somebody else keeps editing, and promise that the plan stays as it was checked.**

```text
Input               Output
8                   ok
put art 540 580     art
put maths 600 660   free
build               maths
at 540              100
at 580              art:540-580 maths:600-660
at 659
busy
periods
```

Minutes 540 to 579 belong to art, and 580 is free because the end is not included. The two lengths, 40 and 60, make 100.

## Understand The Problem

- The check is worth something only if nobody can change the periods after it.
- Two things are shared at first: the list, and each `Period` in it.
- When the constructor throws, there is no half-built object, and the old timetable goes on.

> **Note:** An object without a method that changes it is called immutable.

## Coming Up With The Solution

### Example 1: a coaching class on Sunday

The draft has physics 70 to 90, then english 30 to 70. The copy is sorted: english, physics. 70 is not below 70, so it is fine, and busy is 60. Now the draft's physics is moved to 40. The draft has a clash, but the timetable still says physics at 80.

**Why this example?** The draft and the plan go two ways after the building, which is the point.

### Brute force

Keep the given list and look at it at every question. It is short to write. But then the plan was checked in one state and is read in another, and an overlap can come in after the check.

### Optimal

Begin the constructor with a full copy: a new list and new periods. Sort the copy, so only neighbours need to be compared. Throw if one is bad, and store the copy last. No other method changes it, so no other method has to check anything. `periods()` copies again with the same helper, because the reader gets open fields too.

```text
  the program's draft                     Timetable
  [Period, Period, ...]                   - periods (hidden,
     |                                      sorted, checked)
     |   copy    +-------------------+    -----------------
     +---------> | sort, then check  | -> at(minute)
      list and   +-------------------+    busy()
      periods       |  bad: error         periods()
                    v                        |
               no object is made             v  copies again
                                     [Period, Period, ...]
```

## Writing The Solution

Make one `Timetable`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) to build, O(n) for a question and the extra space is O(n).

Common mistake: Copying the list alone. Adding and dropping in the draft is then harmless, but `edit` still changes the shared `Period`. Sorting before copying is the other one: the caller's draft comes back in a new order.

**Copy on the way in, check the copy, and copy on the way out.**
