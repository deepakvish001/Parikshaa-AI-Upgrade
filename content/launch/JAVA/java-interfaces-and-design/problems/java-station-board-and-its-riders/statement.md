Write the class `Board`, which tells every registered rider about an announced train, **in the order they joined**. A rider with an even number stays; a rider with an odd number leaves the board at once on hearing a message, while the board is still announcing.

- `boolean join(Watcher w)`: register `w` at the end. If already on the board, change nothing and return `false`.
- `boolean leave(Watcher w)`: remove `w`; `false` if not on the board.
- `void announce(int train)`: call `w.hear(this, train)` once for every watcher on the board when the announcement starts.
- `int size()`: number of watchers.

The riders and the program are written.
