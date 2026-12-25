## Problem

**Which form of `++` or `--` returns the right number at each step of a token counter?**

```text
Input   Output
7 6     7
1       8
1       7
2       8
3       -1
3       -1
2       8 7
```

Tokens 7 and 8 are given, then 7 is called. The cancel takes back 8. After that nobody waits, so the next two events give `-1`.

## Understand The Problem

- Issuing reports the old value, the other two report the new value.
- An event that finds nobody waiting changes nothing.

> **Note:** a token already called can not be cancelled.

## Coming Up With The Solution

### Example 1: one waiting token

Start with `next_token = 20` and `serving = 19`. Issue: `next_token++` returns 20 and leaves 21. Issue again returns 21 and leaves 22. Call: `++serving` returns 20. Cancel: `--next_token` returns 21 and leaves 21. Now `serving + 1` equals `next_token`, so nobody waits.

**Why this example?** each step used a different form and the numbers stayed consistent.

### Brute force

Store every waiting token in an array, take the front for a call and the back for a cancel. It works but keeps numbers that two counters already describe.

### Optimal

The waiting tokens are always one unbroken run. Its lower end is `serving + 1` and its upper end is `next_token - 1`. Check that the run is not empty with a `?:`, then move one end and return the value the statement asks for.

## Writing The Solution

Read the input, call `issue_token`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: swapping the two forms; the counters end up right but every returned number is off by one.

**Put `++` before the name when you need the new value, after it when you need the old one.**
