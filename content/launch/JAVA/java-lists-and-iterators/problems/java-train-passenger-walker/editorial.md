## Problem

**How can a `for`-each loop walk through passengers spread over many coaches?**

```text
Input     Output
3 2       30 41 9 END
2 30 41   30 30 41 41 9 -
0         3 80
1 9
F 5
T 2
```

There are three passengers. `F 5` asks for more than that, so it ends with `END`. In `T 2` the two walkers move separately.

## Understand The Problem

- A `for`-each loop calls `iterator()` once and then `hasNext()` and `next()`.
- Two walkers at the same time must not share a position.

> **Note:** `hasNext()` may be called many times before `next()`.

## Coming Up With The Solution

### Example 1: an empty coach in the middle

Take coaches [4], [], [7]. The walker starts at coach 0, seat 0, and `next()` gives 4. The next `hasNext()` sees seat 1 equals the size of coach 0 and moves to coach 1. That one is empty, so it moves on to coach 2. `next()` gives 7.

**Why this example?** it shows why a `while` is needed and not an `if`.

### Brute force

Copy all passengers into one `ArrayList` inside `iterator()` and return its iterator. The answers are right, but with 20000 walkers and 100000 passengers it copies two billion values, even when each walker reads only one.

### Optimal

The iterator object keeps two fields, the coach and the seat. `hasNext()` skips every coach that is used up and tells whether a coach remains; calling it again changes nothing. `next()` calls `hasNext()`, throws `NoSuchElementException` when it is false, and otherwise returns one age and moves the seat. Nothing is copied.

## Writing The Solution

Make one `Rake`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * c + values printed) and the extra space is O(1).

Common mistake: keeping the position in the `Rake` object, so a second walker disturbs the first.

**One iterator, one private position, and no work until someone asks.**
