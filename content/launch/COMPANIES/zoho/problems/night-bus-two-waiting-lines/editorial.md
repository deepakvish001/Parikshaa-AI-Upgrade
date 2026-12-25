## Problem

**Run a bus booking desk with a waiting list where seniors go first, and answer every command.**

```text
Input         Output
1 2 7         CONFIRMED 1 1
BOOK asha 0   WAITING 2 1
BOOK ravi 0   WAITING 3 1
BOOK om 1     3 om
AT 1          CANCELLED 1 MOVED 3 1
CANCEL 1      WAITING 1
STATUS 2      1 1 1
REPORT
```

The one seat goes to ticket 1. Om, a senior, stands before Ravi. So cancelling ticket 1 moves ticket 3, not ticket 2, to the seat.

## Understand The Problem

- A seat is given to the smallest free number.
- A refused booking uses no id.
- A place counts all waiting seniors before any other person.

> **Note:** A queue that only loses its front is easy. Here people also leave from the middle, and anyone can ask for their place at any time.

## Coming Up With The Solution

### Example 1: a cancel in the middle

Waiting ids 4, 6, 9 are normal and 7 is a senior. The order is 7, 4, 6, 9. If 6 cancels, id 9 moves from place 4 to place 3.

**Why this example?** It shows that one cancel changes the places of many people, so places cannot be stored.

### Brute force

Keep two arrays of waiting ids, seniors and others, each in id order. A place is found by searching the array, and a cancel erases from it. This costs O(q^2) in the worst case, but at these limits the simple steps are fast enough in compiled languages, so it is a fair answer. A walk that checks every id one by one in an interpreted language is too slow.

### Optimal

For a line that grows much longer, counting must be logarithmic. Ids grow with time, so inside a group the order is the id order. Keep one Fenwick tree for seniors and one for others, with 1 at every waiting id. A senior's place is the senior count up to the id; others add all seniors. The k-th person is found by walking down the right tree. Seats: a counter for never used seats and a min-heap for freed ones, so `N` can be huge.

## Writing The Solution

Make one `BusDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:night-bus-two-waiting-lines-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: making an array of `N` seats, or leaving a cancelled waiter in the counts.

**When order equals id order, counting replaces the queue.**
