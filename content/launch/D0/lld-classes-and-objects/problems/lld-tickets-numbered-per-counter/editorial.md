## Problem

**Give every ticket a serial from its own window and a number from the whole stand.**

```text
Input           Output
7               a-1 1
open w1 a       a-2 2
issue w1 asha   ok
issue w1 ravi   2 1
cancel w1 1     asha a-1 1
counts w1       2
show 1
made
```

Tickets `a-1` and `a-2` have the numbers 1 and 2. After the cancel 2 are issued and 1 is active, and `show` still finds the old label.

## Understand The Problem

- The serial belongs to one window, so it is a field of that object.
- The number belongs to all tickets together, so it is `static`, on the class.
- `issued` only grows. `active` can shrink, so it cannot give the next serial.

> **Note:** `static` means one value for the class, whatever the number of objects.

## Coming Up With The Solution

### Example 1: two windows on the morning of a fair

Window 1 has code `m`, window 2 has code `n`. Sales go 1, 2, 2, 1. The labels are `m-1`, `n-1`, `n-2`, `m-2`, and the numbers are 1, 2, 3, 4.

**Why this example?** The numbers run straight through, and each serial starts at its own window.

### Brute force

Let the program keep one big list and count in it for every label. It must know which window sold what, and it goes wrong when two windows share a code, because the label no longer says whose ticket it is.

### Optimal

`Ticket` raises the class count in its constructor, so no ticket can be made without being counted. `BookingCounter` keeps its serial and a set of its active tickets. `cancel` takes the object out of this set: a foreign ticket and a cancelled one are both simply not there, and one check covers both rules.

```text
  BookingCounter -- issues --> Ticket
  - code                0..*   - made  «static»  one for all tickets
  - issued                     - passenger
  - active: set of Ticket      - label     code-serial
  + issue(passenger)           - number    place among all
  + cancel(ticket)             + passenger(), label(), number()
  + issued(), active()         + madeSoFar()  «static»
```

## Writing The Solution

Make one `BookingCounter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(t) for t tickets.

Common mistake: Making both counts `static`. With a single window every test is right, and the second window starts at 3 instead of 1.

**Before you write `static`, ask whether the second object should really share it.**
