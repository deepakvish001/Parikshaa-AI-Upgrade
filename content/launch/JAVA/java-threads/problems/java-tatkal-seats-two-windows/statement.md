**Write `static boolean book(SeatBox seats, int k)`**, which books `k` of the remaining tatkal seats, even when two windows ask at the same moment.

The seats live in a `SeatBox`. It works like an `AtomicInteger` and has `get()`, `compareAndSet(expected, update)`, `set(v)`, `addAndGet(d)` and `getAndAdd(d)`.

If at least `k` seats are left, take `k` of them and return `true`. Otherwise change nothing and return `false`. The seats must never go below zero, and a request must never fail while enough seats are left for it.

The program around it is written for you. Its `SeatBox` is slow at reading, so both windows are inside your method together.
