## Problem

**How can many counters share one token number while each keeps its own queue, with nothing open to the outside?**

```text
Input   Output
2 2 7   101
b 1 5   102
b 2 7   103
b 1 4   -1
b 1 9   9
l 1     101
s 1     102
s 2     3
```

The two counters take tokens from the same number, so bookings get `101`, `102` and `103`. Counter 1 already holds two parcels when weight 9 arrives, so it is refused. Its load is 5 + 4 = 9.

## Understand The Problem

- `issued()` counts given tokens only; a refused parcel is not counted.
- `x` writes new properties on the objects. It can never reach a local variable.
- The functions are called without their object, so `this` is not the counter.

> **Note:** where a variable is declared decides who shares it.

## Coming Up With The Solution

### Example 1: two counters, one machine

Open counters A and B with `cap` equal to 3. A books weight 2 and gets `101`. B books weight 6 and gets `102`. A books weight 1 and gets `103`. A sends and returns `101`, and its load is now 1. B still has load 6.

**Why this example?** the token number moved for both counters, while each queue moved alone.

### Brute force

Keep one list of all bookings with their counter number, and scan it for every `send` and `load`. It gives the right answers, but each operation can walk through up to 20000 bookings.

### Optimal

A module is a function that runs once and returns an object. Its local variable `given` lives as long as the returned functions, and no outside code can name it. `openCounter` declares `queue` and `weight` inside itself, so every call makes a fresh pair. The returned functions read these variables directly and never through `this`, so they keep working when taken out of the object. Keeping the weight as a running total makes `load` instant.

## Writing The Solution

Make one `PostOffice`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * cap) and the extra space is O(k * cap).

Common mistake: storing the queue as a property, such as `counter.queue`. Then the outside program can replace it, and the parcels are lost.

**Declare each variable at the level of the thing that should share it.**
