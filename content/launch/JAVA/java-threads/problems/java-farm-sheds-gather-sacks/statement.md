Move sacks from several sheds into one shed, holding all their locks, without deadlock.

Sheds are numbered `1` to `s`; each has a count of sacks and its own lock. An **order** moves `qty` sacks from each of `k` different sheds into one other shed. A count may go below zero (the shed owes sacks). Some orders run alone, some **two at once**, on two threads.

**Write the method `static void gather(Shed into, Shed[] from, int qty)`** in the class `Farm`. A `Shed` has `int id()`, `void lock()`, `void unlock()` and `void add(long sacks)`.

- Lock the order's sheds only with `lock()`, and unlock them all before you return.
- Take `qty` from every shed in `from` and add the total to `into`, with `add`.
- The order is one step: your thread must hold the lock of **every** shed in it at each call of `add`.
- Two orders at once must never block each other for ever.
- Orders with no shed in common must not wait for each other.

The class `Shed` and the program are given; it prints a message if a rule is broken.
