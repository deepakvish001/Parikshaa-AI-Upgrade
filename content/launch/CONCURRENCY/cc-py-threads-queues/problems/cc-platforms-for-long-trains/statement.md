A railway junction has `k` short platforms. A long train needs `w` of them at once. Every train that arrives is a thread.

**Write the class `Yard`.** `Yard(k, make_semaphore)` starts with all `k` platforms free. `make_semaphore(n)` gives an object like `threading.Semaphore(n)`, with `acquire(blocking=True)`, `release(n=1)` and `with`. Use it for all waiting.

- `enter(w)` returns when the train has `w` platforms. Trains get in **strictly in the order they called**: a small train never passes a big one that waits.
- `try_enter(w)` is for a special train that never waits. If nobody is waiting and `w` platforms are free, it takes them and returns `True`. Otherwise it takes nothing and returns `False`.
- `leave(w)` gives back `w` platforms.

Trains that are inside stay until the input says they depart, and some waiting trains may never get in. The program around the class is written for you.
