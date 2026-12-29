## Problem

**Let a parcel's status change only along a fixed set of moves, and refuse the rest without a trace.**

```text
Input                  Output
8                      yes
new saree              yes
move saree PICKED      yes
move saree HUB         HUB DELIVERED RETURNED
move saree OUT         yes
next saree             DELIVERED 4
move saree DELIVERED   yes
status saree
closed saree
```

BOOKED, PICKED, HUB, OUT and DELIVERED are four moves, and each is in the list. From OUT the parcel may go back to HUB, be DELIVERED or be RETURNED, in the enum's order.

## Understand The Problem

- The order of the constants is only an order for printing. It is not the rule: OUT may go back to HUB, and BOOKED may not go to HUB.
- A refused move leaves the status and the count exactly as they were.
- A parcel is closed when its row of the table is empty. No extra flag is needed.

> **Note:** A table of statuses and moves is the simplest form of a state machine.

## Coming Up With The Solution

### Example 1: a pair of shoes nobody was home for

BOOKED, PICKED, HUB, OUT: three moves. Nobody opens, so back to HUB, and OUT again: five. The customer says no: RETURNED, six moves, and the parcel is closed.

**Why this example?** It uses the one move that goes back, which every rule of the kind "later is allowed" gets wrong.

### Brute force

Write a chain of `if`s in `moveTo`, another in `nextStatuses` and one more in `isClosed`. When a new move is allowed, all three must be changed, and one will be forgotten.

### Optimal

Write the moves once, as a table from a status to the list of its next ones. `moveTo` looks in it, `nextStatuses` copies a row, `isClosed` asks whether the row is empty. All parcels share the table, while each parcel has its own status and count.

```text
   Parcel ----------------------> «enum» Status
   - status, moves           1    BOOKED PICKED HUB OUT
   + moveTo(status)               DELIVERED RETURNED CANCELLED
   + nextStatuses(), isClosed()

   BOOKED --> PICKED --> HUB <--> OUT --> DELIVERED
      |                            |
      v                            v
   CANCELLED                    RETURNED
```

## Writing The Solution

Make one `Parcel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1).

Common mistake: Returning the row of the table itself. The caller empties his list, and from then on no parcel anywhere can be picked up. Return a copy.

**Write a rule once as data, and hand out copies of it.**
