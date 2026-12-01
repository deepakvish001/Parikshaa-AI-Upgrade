At Bhopal Junction, the enquiry board remembers the train numbers that were announced last. Its memory has exactly `n` slots, arranged as a ring. When the memory is full and a new train is announced, the board forgets the **oldest** number to make room for the new one. The station staff also send two kinds of requests to the board.

There are `q` commands, one per line:

- `A x`: train `x` is announced. Store `x` as the newest number. If `n` numbers are already stored, the oldest one is overwritten and lost.
- `D`: the oldest stored number is removed. The answer is that number, or `EMPTY` if nothing is stored.
- `G k`: look at the `k`-th oldest stored number without removing it (`k = 1` is the oldest). The answer is that number, or `NONE` if fewer than `k` numbers are stored.

**Run the commands in order and print the answer to every `D` and `G` on its own line. At the end, print all stored numbers from the oldest to the newest on one line, or `EMPTY` if nothing is stored.**

Build the memory yourself as a circular buffer: an array `slots` of size `n`, the slot `front` of the oldest number, and the number `count` of stored numbers. Write three functions:

- `addNumber(x)` stores `x`, overwriting the oldest number when the memory is full;
- `dropOldest()` removes the oldest number and returns it, or returns `-1` if nothing is stored;
- `kthOldest(k)` returns the `k`-th oldest number, or `-1` if fewer than `k` are stored.

In Python and C the names are `add_number`, `drop_oldest` and `kth_oldest`. Train numbers are at least 1, so `-1` can never be a real number. Every command must take `O(1)` time: do not shift the array.
