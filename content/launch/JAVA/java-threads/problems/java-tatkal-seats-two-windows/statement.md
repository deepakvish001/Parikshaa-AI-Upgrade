A train has some tatkal seats left. Sometimes two booking windows ask for seats **at the same moment**.

The seats live in a `SeatBox`. It works like an `AtomicInteger` and has `get()`, `compareAndSet(expected, update)`, `set(v)`, `addAndGet(d)` and `getAndAdd(d)`.

**Write `static boolean book(SeatBox seats, int k)`.** If at least `k` seats are left, take `k` of them and return `true`. Otherwise change nothing and return `false`. The seats must never go below zero, and a request must never fail while enough seats are left for it.

The program around it is written for you. Its `SeatBox` is slow at reading, so both windows are inside your method together.
