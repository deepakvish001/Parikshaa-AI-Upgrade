## Problem

**Which collection gives a line where the passenger who came first is served first?**

```text
Input         Output
4             asha
join 1 asha   -
serve 1       0
serve 1
close 2
```

`asha` joins and is served at once. The next serve finds an empty line, and closing window 2 moves nobody.

## Understand The Problem

- Joining happens at the back and serving at the front, two different ends.
- `skip` uses both ends for the same passenger.

> **Note:** an empty line answers `-`, and closing it moves 0 people.

## Coming Up With The Solution

### Example 1: a skip and a close

Window 1 holds `a b c`. A `skip` takes `a` from the front and adds it at the back, so the line is `b c a`. Now `close 1`: `b` walks first to window 2, then `c`, then `a`, and each joins at the back there.

**Why this example?** the order in window 2 is the same as it was in window 1, because we always take the front.

### Brute force

Keep an `ArrayList`, add at the end and call `remove(0)` to serve. The answers are right, but every removal shifts all the names that remain, so a long line makes serving slow.

### Optimal

An `ArrayDeque` works at both ends in constant time. `addLast` joins, `pollFirst` serves and `peekFirst` looks. `skip` is a poll followed by an add. `closeInto` repeats: poll the front, join the other line, count one, until this line is empty. Iterating goes from head to tail, so the listing needs no reversing.

## Writing The Solution

Make one `TicketLine`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) in the worst case because of close, O(1) for the other commands and the extra space is O(n).

Common mistake: using `push` to join. `push` adds at the head, which turns the queue into a stack and serves the newest passenger first.

**Join at the tail, leave from the head.**
