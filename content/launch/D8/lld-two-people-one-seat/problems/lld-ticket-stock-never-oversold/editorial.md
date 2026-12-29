## Problem

**Sell from one shared stock so that the count and the money always fit together.**

```text
Input           Output
7               40
add late 1000   1000
sell late 4     -1
sell late 100   896
sell noon 1     0
left late       1040
left noon
taken
```

Tickets cost 10 while there are many. 4 and 100 are sold for 40 and 1000, so 896 are left. `noon` has none, and that sale changes nothing.

## Understand The Problem

- Tickets added are always tickets left plus tickets sold.
- The price belongs to the count before the sale, so two sales with the same count mean that one of them did not see the other.
- A refused sale leaves no trace.

> **Note:** A sentence that must be true whenever nobody is inside, like the first point, is called an invariant.

## Coming Up With The Solution

### Example 1: `fair` with 3 tickets, and two buyers who want 2 each

Without a lock both read 3 and both think that there is enough. Both pay 497 a ticket, and the count ends at -1. With a lock the first pays 994 and leaves 1. The second then reads 1 and gets `-1`.

**Why this example?** Three tickets are enough for one buyer and not for two.

### Brute force

Read, compare, take off, as for one thread. A crowd then sells tickets that do not exist, and the money is wrong even where the count happens to be right.

### Optimal

The count and the money sit in one class behind one mutex, because one sale changes both. `sell` takes the lock before its first look and keeps it to the end. `left` and `taken` lock too, so nobody sees half a sale.

```text
  thread 1 --+
  thread 2 --+--> TicketStock ------------> «interface» PriceList
  thread 3 --+    - mutex                     priceOf(show, left)
                  - show -> left                     ^
                  - money                            |
                  add, sell               RisingPrice (the program's)
                  left, taken
```

## Writing The Solution

Make one `TicketStock`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log s) for a sale and the extra space is O(s).

Common mistake: Making the count atomic and leaving the rest. Each subtraction is safe then, but the check before it and the money after it are not part of it.

**Guard together what changes together.**
