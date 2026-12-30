## Problem

**Pair bills and payments that lie close enough in time, and drop every event the moment no new partner can come.**

```text
Input             Output
8                 b1 pairs - held 1
2 10 3            p1 pairs b1 held 2
bill 100 981 b1   p2 late
pay 105 981 p1    p3 pairs b1 held 3
pay 99 981 p2     b2 pairs p1 held 4
pay 103 981 p3    p4 pairs - held 3
bill 107 981 b2   p5 pairs b2 held 3
pay 112 742 p4
pay 117 981 p5
```

`b1` finds two payments. `p4` belongs to another phone, yet it moves the mark to 109, and with that `p1` and `p3` leave the memory.

## Understand The Problem

- Either side may come first, so every accepted event looks among the other side and then waits itself.
- The mark says which times can still arrive. It is the only thing that allows you to forget.
- The interval is not the same in both directions, so neither is the waiting.

> **Note:** A pair is found once only: by the one of the two that arrives second.

## Coming Up With The Solution

### Example 1: how long each side waits

`before` 2, `after` 10. A bill of 100 pairs with payments up to 110, so it stays until the mark is 111. A payment of 100 pairs with bills from 90 to 102, so it goes when the mark is 103.

**Why this example?** Turn the rule round for the payment: its bills lie between `time - after` and `time + before`. The last useful moment is therefore `time + before`.

### Brute force

Keep everything and look at all events each time. With 3000 events that still works; a shop that is open for a year has memory for a year.

### Optimal

On arrival compare the time with the mark, then raise the mark. Take all events whose last useful moment is below it from a heap, and out of their lists. Look for partners in the list of the other kind and the same phone, sort them, and add the new event to its list and to the heap. No accepted partner can be missing: its last useful moment is at least the time of the new event, and so at least the mark.

## Writing The Solution

Make one `Matcher`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log q + events of the same phone) per event and the extra space is O(events that can still pair).

Common mistake: Cleaning up only when the same phone comes again. Tests with few customers look fine, but most customers come once, and their events stay for ever.

**State needs a date of expiry on the day it is created.**
