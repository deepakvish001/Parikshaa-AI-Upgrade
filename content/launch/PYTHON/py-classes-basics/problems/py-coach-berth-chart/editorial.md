## Problem

**How can our own chart class answer `len`, `in`, `[]` and a `for` loop?**

```text
Input       Output
8           yes
book A 12   yes
book A 5    no
book A 12   5
get A 0     12
get A -1    5 12
all A       no
has B 5     none
get A 2
```

Booking 12 a second time gives `no`. The booked berths in order are 5 and 12, so position 0 is 5 and position -1 is 12. Coach B has nothing, and position 2 does not exist.

## Understand The Problem

- Positions follow the berth numbers, not the time of booking.
- Each coach needs its own set of berths.
- A missing position must raise `IndexError`, not return a value.

> **Note:** a `for` loop with only `__getitem__` asks for positions 0, 1, 2 and so on until `IndexError`.

## Coming Up With The Solution

### Example 1: a middle cancel

Book 30, 10 and 20. Sorted they are 10, 20, 30, so `chart[1]` is 20. Cancel 20; now `chart[1]` is 30, `len` is 2 and `20 in chart` is false. A loop reads positions 0 and 1, then position 2 raises and the loop ends.

**Why this example?** it shows that positions move after a cancel, with no extra work.

### Brute force

Keep 80 flags and walk all of them for every question, at most 3000 walks of 80 steps. It is quick enough but the program could not use `len`, `in` or `[]` on it.

### Optimal

Keep a set made in `__init__`, so every chart has its own. `__len__` returns its size and `__contains__` looks in it, both at once. `__getitem__` sorts the set and indexes the list: a list already handles negative positions and raises `IndexError` past the ends. With at most 80 berths sorting is cheap.

## Writing The Solution

Make one `BerthChart`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * 80 log 80) and the extra space is O(80).

Common mistake: writing `booked = set()` in the class body, so both coaches share one set.

**Special methods let your class speak the language of built-in containers.**
