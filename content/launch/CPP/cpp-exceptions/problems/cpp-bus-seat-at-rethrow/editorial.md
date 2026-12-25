## Problem

**How do you check a seat and count every failure without changing what the caller sees?**

```text
Input   Output
2 4     taken
.x#     broken seat
x.      no such seat
1 1 2   engine 40
1 1 3   faults 3
1 2 3
2 40
```

Seat 2 of row 1 is `x`, so it is taken. Seat 3 there is `#`, which is an `invalid_argument`. Row 2 has no seat 3, so `at()` throws. The engine fault is the third fault.

## Understand The Problem

- Rows and seats count from 1, so subtract 1.
- A thrown `int` is also a fault.

> **Note:** a position one past the end does not exist.

## Coming Up With The Solution

### Example 1: a shout and a bad seat

Take one row `x`, then the requests `3 9` and `1 1 2`. The shout throws the number 9; the handler counts 1 fault and rethrows, and the program prints `shout 9`. The second request asks `at(1)` of a string of length 1, which throws `out_of_range`; faults become 2.

**Why this example?** both kinds pass through the same handler and keep their own type.

### Brute force

Write a separate `catch` for each type, count in every one and rethrow. It is long, and a type that you did not list, here an `int`, slips past without being counted.

### Optimal

`bus.at(row - 1).at(seat - 1)` checks both positions; a negative value becomes a very large unsigned number and fails too. Throw `invalid_argument` for `#`. In `runLogged`, put the job in a `try`, catch with `catch (...)`, add 1 and write `throw;`. The original object keeps flying with its real type, so the caller's handlers still match.

## Writing The Solution

Read the input, call `runLogged`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: catching `const exception& e` and writing `throw e;`, which copies only the base part, so the caller sees `unknown`.

**To pass an exception on, say `throw;` and nothing more.**
