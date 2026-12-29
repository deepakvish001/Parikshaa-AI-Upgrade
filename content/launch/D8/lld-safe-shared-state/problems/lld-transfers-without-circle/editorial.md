## Problem

**Move money between accounts from many threads, all or nothing, and never get stuck.**

```text
Input                    Output
8                        yes
open 7 100               yes
open 3 20                0
open 5 0                 110
move 7 3 30              120
settle 2 7 5 70 5 3 60
show 7
show 3
total
```

The settlement may use the 70 that its own first move brings to account 5. Money only changes places, so the total stays 120.

## Understand The Problem

- One call may need many locks, and it needs them all at the same time.
- A refused call must leave the balances and the locks as they were.
- `total` reads only, but it needs all its accounts at one moment too.

> **Note:** A deadlock needs a circle: each thread holds something and waits for the next one.

## Coming Up With The Solution

### Example 1: three friends and one order

Accounts 2, 5 and 8. Threads want 2 and 5, 5 and 8, 8 and 2. The third one starts with 2, not with 8. So the thread that holds 8 wants nothing more, finishes, and frees the next one.

**Why this example?** Whoever holds the highest number of all never waits, so somebody can always go on.

### Brute force

One lock for the desk. It is right and simple, but a thousand transfers between a thousand other accounts stand in one line.

### Optimal

Let one private method, `lockAll`, be the only place that takes locks. It puts the accounts into a `TreeMap` by number, which sorts them and drops repeats. `settle` works on its own map of balances, writes only if every move was possible, and unlocks in `finally`. `transfer` is a settlement with one move. This shape keeps the order rule in one place, so no later method can break it by accident.

```text
  TransferDesk                              «interface»
  transfer(from, to, amount) --+            Account
  settle(moves) <--------------+   0..*     number()
  total(accounts)  -----------------------> lock(), unlock()
       |                locks by number     balance(), setBalance()
       | reads 0..*                               ^
       v                                          | from, to
     Move  ---------------------------------------+
     amount
```

## Writing The Solution

Make one `TransferDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m) for a call and the extra space is O(m).

Common mistake: Locking `from` and then `to`. It works in every test with one thread, and stops for ever on the day when two people pay each other at the same moment.

**When you need many locks, give them one order and one place that takes them.**
