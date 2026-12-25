## Problem

**How do you make a small record with named fields that keeps old versions safe?**

```text
Input     Output
2 5       95 2 10
120 1 0   95 2 10
95 2 10   120 1 0
W
K 1
D 1 10
W
O
```

Train 95 is 10 minutes late and is the worst. The delay brings train 120 to 10 too, and the smaller number wins. The kept card of 120 was taken before the delay, so it shows 0.

## Understand The Problem

- `K` keeps the card object itself, not a copy.
- The driver reads fields by name and by position and unpacks them.
- On equal delay the smaller number wins.

> **Note:** a change must give back a new card, and the driver stores it in the list.

## Coming Up With The Solution

### Example 1: a kept card and a later change

Take card (30, 4, 6). Keep it, then delay it by 5. `delay` returns (30, 4, 11), and the list now holds that. The kept name still points to (30, 4, 6). Moving the new card to platform 2 gives (30, 2, 11). The delay is carried over, because only the platform was replaced.

**Why this example?** it shows the two changes and the old card side by side.

### Brute force

Plain tuples work, but then you write `t[2]` and have to remember what position 2 means, and you rebuild all three items by hand in every change.

### Optimal

`namedtuple("Train", "number platform late")` builds a small tuple class. Its fields can be read by name or by index, it unpacks like any tuple, and it cannot be modified. `_replace` returns a copy with some fields changed. `worst` takes the minimum of `(-late, number)`, so a larger delay comes first and then the smaller number.

## Writing The Solution

Make one `Train`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: using an ordinary class and adding minutes to it, which also changes the card that someone else kept.

**A named tuple is a record you can trust: make a new one instead of changing it.**
