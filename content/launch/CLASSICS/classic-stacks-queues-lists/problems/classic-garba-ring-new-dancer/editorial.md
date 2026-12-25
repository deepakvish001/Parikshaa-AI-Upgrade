## Problem

**Put x into the sorted ring at the first good gap after start, and print the ring from start.**

```text
Input       Output
5 2 4       7 9 1 3 4 5
3 7 1 9 5
5 4 1 3 2
```

Reading from dancer 2 gives 7, 9, 1, 3, 5. The pairs 7 and 9, 9 and 1, and 1 and 3 refuse 4. The pair 3 and 5 takes it.

## Understand The Problem

- `after[i]` is the clockwise neighbour, so the ring is read by following links.
- `start` can be anywhere, not at the smallest number.
- The printed ring begins with the number of `start`, so a number placed just before `start` is printed last.

> **Note:** When all numbers are equal there is no place where the numbers go down.

## Coming Up With The Solution

### Example 1: a new largest number

Take the ring 6, 8, 2, 4 read from start, and x equal to 9. Between 6 and 8 the number 9 does not fit. Between 8 and 2 the numbers go down, and 9 is at least 8, so it fits there. The result is 6, 8, 9, 2, 4.

**Why this example?** The only good gap is the one where the order breaks, and a plain between test misses it.

### Brute force

Try each gap, build the whole new ring and count the places where it goes down. That is 50000 rings of 50000 numbers.

### Optimal

Walk from start and look at each pair a, b. Take the pair if a is at most x and x is at most b. Take it also if a is greater than b and x is at least a or at most b. If a full turn gives nothing, all numbers are equal, so use the first gap. An interviewer may then ask for deletion from such a ring.

## Writing The Solution

Read the input, call `joinRing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-garba-ring-new-dancer-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the pair where the largest meets the smallest, or looping for ever when all numbers are equal.

**One normal gap test, one test for the drop, and a stop after one full turn.**
