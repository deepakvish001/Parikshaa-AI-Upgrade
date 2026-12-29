## Problem

**Sell seats by quota, move the waiting people up, and end the quotas with the chart.**

```text
Input                    Output
10                       yes
quota general 2 2 all    yes
quota ladies 1 1 women   1
book general 30 m        0
book ladies 25 m         2
book general 41 w        3
book general 19 m        waiting 1
status 3                 up 3 1
cancel 1                 yes
status 3                 seat 1
seats                    3 2 0
```

Ticket 3 waits first in its quota, so it gets seat 1 the moment ticket 1 is cancelled. The free seat 3 does not help it yet, because it belongs to another quota.

## Understand The Problem

- In a quota nobody waits while a seat is free, so a cancelled ticket frees at most one seat for one person.
- The waiting place is a position in a list. It changes without the ticket doing anything.
- The notice belongs to moving up, not to booking.

> **Note:** The chart does not bring new rules for cancelling. It only changes who shares a line.

## Coming Up With The Solution

### Example 1: two quotas and the evening chart

General has seat 1, ladies have seat 2. Tickets 1 and 2 sit in general and ladies, ticket 3 waits in ladies, ticket 4 in general. The chart makes the line 3, 4. Now ticket 1 of general is cancelled, and ticket 3 gets seat 1.

**Why this example?** Before the chart, ticket 4 would have got that seat.

### Brute force

Keep one list of tickets and search it after each command. Every method then asks whether the chart is made, and the two halves soon differ.

### Optimal

A `Pool` holds free seats and waiting tickets and has one method, `fill`, that gives seats out while there are both. A `Quota` adds what only counts for booking: a rule and a longest line. A `Ticket` knows its pool, so cancelling is remove and fill, before and after the chart. The chart joins the pools, points the tickets at the joined one and fills it. Who hears about it is the notice's affair.

```text
 «interface» Notice <------- Train
   movedUp(ticket, seat)     addQuota, book, cancel
                             makeChart, status, seats
                               |              |
                               | 0..*         | 0..*
                               v              v
 «interface» QuotaRule <---- Quota ------>  Pool <----- Ticket
   allows(age, woman)        longest        free seats  number, seat
     ^      ^      ^                        waiting     cancelled
     |      |      |                        fill(notice)
   All   Women   FromAge (the program's)
```

## Writing The Solution

Make one `Train`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w + s) for a command, O(t log t) once for the chart, with w waiting tickets, s seats and t tickets and the extra space is O(t + s).

Common mistake: Joining the waiting lists but leaving the tickets with seats in their old quota. When one of them is cancelled, the seat goes into a pool where nobody waits any more.

**When a rule changes who shares, change the shared object and not the methods.**
