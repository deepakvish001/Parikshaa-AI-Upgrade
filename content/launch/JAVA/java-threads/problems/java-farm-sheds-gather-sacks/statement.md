A farm has sheds numbered `1` to `s`, each with a count of grain sacks and its own lock. An **order** moves `qty` sacks from each of `k` different sheds into one other shed. A count may go below zero: the shed then owes sacks. Some orders are done alone, and some come **two at once**, on two threads.

**Write the method `static void gather(Shed into, Shed[] from, int qty)`** in the class `Farm`. A `Shed` has `int id()`, `void lock()`, `void unlock()` and `void add(long sacks)`.

- Lock the sheds of the order only with `lock()`, and unlock them all before you return.
- Take `qty` from every shed in `from` and add the total to `into`, with `add`.
- The whole order is one step: **every** shed of the order must be locked by your thread at each call of `add`.
- Two orders at once must never block each other for ever.
- Two orders with no shed in common must not wait for each other.

The class `Shed` and the program are written for you. It prints a message instead if a rule is broken.
