## Problem

**How can a list of coaches of mixed types be copied so that the two lists live apart?**

```text
Input   Output
6       yes
1 C 2   yes
2 1 1   1 2 1600
3       1 1 300
2 1 1
4
5
```

One chair coach of 2 seats has 1 booked when the plan is copied. Booking 1 more fills the real coach: `600 + 1000`. The plan still earns 300.

## Understand The Problem

- The vector holds base pointers, so the copy must ask each object for its type's copy.
- `unique_ptr` itself cannot be copied, only moved.

> **Note:** booking the plan must never change the real train either.

## Coming Up With The Solution

### Example 1: a plan that stays behind

Add a sleeper of 3 seats and book 2. Copy the train: the clone is a new `Sleeper` with 2 booked. Book 1 more on the real one: it has 3 seats and earns 1500. The plan still has 2 and earns 1000.

**Why this example?** the two objects share nothing after the copy.

### Brute force

Build an empty coach of the same type and book its seats again one by one. It gives the right numbers, but with 150 coaches of a lakh seats and many copies it is billions of calls.

### Optimal

Let the object copy itself. `clone` is virtual, so the call lands in the class that the coach really is, where `make_unique<Sleeper>(*this)` uses the built-in copy constructor and copies the bookings. `copyRake` is one loop.

## Writing The Solution

Make one `Coach`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: returning `make_unique<Chair>(cap)` in `clone`, which gives an empty coach.

**To copy through a base pointer, ask the object to clone itself.**
