## Problem

**How do you design bookings so that the waiting line stays fair after every cancel?**

```text
Input              Output
1 7                abstract ok
4 50               1 confirmed 150
book 1 regular 3   2 waiting
book 1 regular 2   3 waiting
book 1 crew 1      refund 120
cancel 1           promoted 2 100
info 3             promoted 3 0
show 1             CONFIRMED 0
money              free 1 waiting 0
                   130
```

Booking 1 takes 3 of 4 seats. Booking 2 does not fit, and booking 3 waits behind it. Cancelling booking 1 refunds 150 - 30 and confirms both.

## Understand The Problem

- Free seats alone do not decide: an earlier waiting booking comes first.
- The money held is what was paid minus what was refunded.

> **Note:** a refused booking gets no number.

## Coming Up With The Solution

### Example 1: a blocked front

A screening has 4 seats, two bookings of 2 seats are confirmed, then one asks for 4 and one for 1. Cancel a booking of 2: the front needs 4, so nobody moves, although 1 seat would fit. Cancel the booking of 4: now the booking of 1 is at the front and is confirmed.

**Why this example?** it shows both rules of the line at once.

### Brute force

Keeping only a list of bookings and scanning it to count free seats and find the front is correct, but costs O(q) a command, about 10^7 steps here, and repeats the same filter everywhere.

### Optimal

The abstract `Pass` gives each pass its price rule and limit, and `Pass.of` turns a word into an object. A dataclass holds a booking, `State` its stage. Each screening is composed of its free seats and a `deque`. One private method confirms a booking and another serves the front while it fits. `book` and `cancel` both rely on them, so the rules live in one place. Removing from the middle of the line costs its length, which is fine here.

## Writing The Solution

Make one `Festival`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) in the worst case, O(q) deque work besides removals and the extra space is O(n + q).

Common mistake: serving the line only when seats become free, and forgetting that a removed front can unblock the rest.

**Write the line rule once and call it after every change that could move someone.**
