## Problem

**Give every booking one of D slots so that nobody has two bookings in one slot.**

```text
Input   Output
3 2     2 1 2 1 2 1
1 1
1 2
2 2
2 3
3 3
3 1
```

In sample 1 each person has two bookings. The bookings form a closed walk of six, and taking them alternately gives each person one booking in each slot.

## Understand The Problem

- A booking is a line between an assistant and a customer.
- Each person has exactly `D` bookings, so `D` slots are needed and no slot can be left free for anyone.
- `D` is a power of two.

> **Note:** Because every person is full in every slot, a greedy choice easily paints itself into a corner.

## Coming Up With The Solution

### Example 1: two assistants, two customers

Take D = 2 and the bookings (1,1), (1,2), (2,2), (2,1). Walk from assistant 1 to customer 1, back to assistant 2, to customer 2, and back to assistant 1. Put the walked bookings into halves 1, 2, 1, 2. Each person gets one booking in each half.

**Why this example?** It shows that going along a walk, the two bookings used at a person, one in and one out, land in different halves.

### Brute force

Try slots booking by booking and go back when stuck. The number of choices grows exponentially.

### Optimal

Every person has an even number of bookings, so a walk from any person can only stop where it began. Assistants and customers alternate, so each closed walk has even length. Put its bookings alternately into two halves. Every passage through a person gives one booking to each half, and so do the first and last steps. So each half gives everyone exactly D/2 bookings. Give the first half the lower D/2 slots and the second half the rest, and repeat. There are log D levels, each linear.

## Writing The Solution

Read the input, call `assignSlots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trial-room-slots-every-booking-run]]

The time complexity is O(n·D·log D) and the extra space is O(n·D).

Common mistake: searching a person's list from its start every time. When D is large this turns linear work into quadratic.

**In a regular bipartite graph of even degree, closed walks cut the degree exactly in half.**
