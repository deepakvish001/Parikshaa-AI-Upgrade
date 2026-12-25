## Problem

**How do you add up points from people whose classes have nothing in common?**

```text
Input          Output
4              2 80 om
bat anu 30
coach raj 99
bowl om 2
tally
```

The batter gives 30 and the bowler gives 50. The coach's `points` is the number 99, which cannot be called, so it is ignored.

## Understand The Problem

- There is no shared parent class.
- `points` may be a method, a function kept on the object, a plain number, or missing.
- A kind of member can be created while the program runs.

> **Note:** zero and negative points are real points.

## Coming Up With The Solution

### Example 1: a day of penalties

Take a fan, a guest with -4 and a new member with -2. The fan has no `points`. The guest counts with -4 and becomes the best so far. The new member counts with -2, which is larger, and takes the place. The answer is 2, -6 and the new member's name.

**Why this example?** the best is negative, so a best that starts at zero would name nobody.

### Brute force

List every class with `isinstance` and handle each one. It works until a new class joins the club, and then it silently skips that member.

### Optimal

Python does not need a common parent. Take `getattr(person, "points", None)`, which also finds a function stored on the object. If `callable` says no, skip the person. Otherwise call it, add to the count and the sum, and keep the name only when the value is strictly larger than the best so far, with the best starting as `None`.

## Writing The Solution

Read the input, call `tally`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: asking `hasattr` only; the coach passes that test and calling a number crashes.

**If it can do what you need, its class does not matter.**
