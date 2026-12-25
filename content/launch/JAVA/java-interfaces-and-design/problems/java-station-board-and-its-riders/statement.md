Riders at a railway station register their phones on the station board. When a train is announced, the board tells every registered rider, **in the order they joined**. A rider with an even number is a regular and stays. A rider with an odd number wants one message only: on hearing it, the rider leaves the board at once, while the board is still announcing.

**Write the class `Board`.** It needs:

- `boolean join(Watcher w)`: register `w` at the end. If `w` is already on the board, change nothing and return `false`.
- `boolean leave(Watcher w)`: remove `w`. Return `false` if it is not on the board.
- `void announce(int train)`: call `w.hear(this, train)` once for every watcher who is on the board when the announcement starts.
- `int size()`: the number of watchers on the board.

The riders and the program around them are written for you.
