## Problem

**Keep prices that many threads read at the same time and few threads change, so that nobody ever sees half a change.**

```text
Input         Output
8             -1
put rice 60   -1
put dal 90    60
put rice 62   90
or dal 5      rice
under 70      yes
up 10         dal rice
under 1000    -1
price salt
```

`or dal 5` finds dal and leaves its price. Then 62 and 90 both grow by 10, so rice costs 72 and dal 100.

## Understand The Problem

- `price`, `find` and `snapshot` only read; `put`, `priceOr` and `reprice` may change something.
- `find` and `reprice` take long, because they call code of the program for each item.
- Each of them is one step for everybody else, however long it takes.

> **Note:** Readers do not disturb each other. Only a reader and a writer do, or two writers.

## Coming Up With The Solution

### Example 1: a price board during a sale

soap costs 30 and tea 990, and all prices shall rise by 20. The writer makes a new list: soap 50, and tea 1010, which is refused. It throws the new list away. The old one was never touched, so there is nothing to repair, and the readers who waited see 30 and 990.

**Why this example?** It shows why the new prices do not go into the old map one by one.

### Brute force

Make every method synchronized. All answers are right. But ten slow searches take ten times as long as one, though none of them changes anything.

### Optimal

Use a `ReentrantReadWriteLock`. Methods that read take the read lock, which many threads can hold together. Methods that change take the write lock, which shuts everybody else out. `reprice` fills a new map and swaps it in at the end; `snapshot` gives out a copy. `priceOr` looks with the read lock, lets go, takes the write lock and looks again. This shape hides all locking inside one class, so callers cannot forget it. An immutable map that each writer replaces, with one lock for writers, is right too.

```text
                 Catalogue
                 prices: name -> price, sorted
                 one read-write lock
     readers together          |        a writer alone
     price, find, snapshot     |        put, priceOr, reprice
            |                                    |
            v                                    v
     «interface» Filter                 «interface» Rule
     accepts(name, price)               next(name, price)
```

## Writing The Solution

Make one `Catalogue`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a find, a reprice or a snapshot and the extra space is O(n).

Common mistake: Asking for the write lock while still holding the read lock. The write lock waits for all readers to leave, and one of them is the thread itself.

**Let readers share, let a writer be alone, and show a change only when it is complete.**
