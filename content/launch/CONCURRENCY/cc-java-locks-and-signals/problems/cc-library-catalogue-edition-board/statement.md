A library prints its catalogue in **editions**. An edition has a number and, for every shelf, the count of copies. New editions are built by some threads while other threads read the board.

**Write the class `Board`** (and your own class that implements `Edition`).

- `boolean publish(int number, int shelves, IntUnaryOperator copiesOf)` builds an edition. It calls `copiesOf.applyAsInt(i)` exactly once for each shelf `i` from `0` to `shelves - 1`, in that order. A call may take a long time.
- When the edition is complete, it goes on the board **only if its number is strictly greater** than the number on the board at that moment. Return `true` if it went on the board.
- `Edition current()` returns the edition on the board, or `null` if there is none yet.

A reader must see only **complete** editions. An edition that a reader already holds must **never change**. While an edition is being built, `current()` and other `publish` calls must not wait for it.

The program around your class is written. During some calls of `copiesOf` it starts another thread that looks at the board, or first publishes a rival edition, and it waits for that thread. At the end it reads every edition it has kept once more.
