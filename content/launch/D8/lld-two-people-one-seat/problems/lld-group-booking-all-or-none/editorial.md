## Problem

**Book a set of seats in one step, with one lock for each seat.**

```text
Input              Output
6                  ok
hall a1 a2 a3      taken
book meera a3 a1   meera - meera
book ravi a1 a2    unknown
show               ok
book tara a9
book tara a2
```

Meera gets `a3` and `a1` together. Ravi needs `a1` too, so he is refused and `a2` stays free. `a9` is unknown, and tara gets `a2`.

## Understand The Problem

- All seats are looked at before the first one is given.
- The locks stay closed during the payment, so nobody can take a seat in between.
- Only the wanted seats are locked, so other groups go on.

> **Note:** A circle of threads in which each waits for the next is called a deadlock.

## Coming Up With The Solution

### Example 1: seats `d1` and `d2`, groups of anu and dev

Anu asks for `d1 d2`, Dev for `d2 d1`. In the asked order Anu locks `d1`, Dev locks `d2`, and now both wait for ever. In the order of names both begin with `d1`. Dev waits there with empty hands, Anu gets both seats, and Dev then hears `taken`.

**Why this example?** Two seats and two groups are the smallest circle there is.

### Brute force

Put one lock around `book`. No circle is possible, but a slow payment stops the whole hall.

### Optimal

A `map` from name to seat drops double names and sorts the rest. One `unique_lock` for each seat goes into a vector, in that order. Then come the look, the payment and the writing. The vector opens every lock on each way out, also when the cashier throws.

```text
  group 1 --+
  group 2 --+--> GroupDesk --------------> «interface» Cashier
  group 3 --+    book(person, wanted)        take(person, seats)
                     |
                     | 1..*
                     v
               «interface» Seat (one lock each)
                 name, lock, try_lock, unlock
                 holder, give
```

## Writing The Solution

Make one `GroupDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log s) for k seats and the extra space is O(k).

Common mistake: Calling `lock()` and `unlock()` by hand. Each `return` needs its own unlock, and an exception skips them all.

**Many locks need one order, and each lock needs an owner that opens it.**
