At the farm fair, a board shows the `k` heaviest entries. There are two boards: one only for pumpkins, and an open one for any produce. `Pumpkin` and `Melon` extend `Produce`, and `Produce implements Comparable<Produce>` by weight only.

**Write the class `Board<T extends Comparable<? super T>>`.** A larger value by `compareTo` is better. Among equal entries, the one added earlier stays ahead.

- `Board(int k)` makes an empty board with `k` places.
- `boolean add(T x)` puts `x` in its place. If there are then more than `k` entries, the last one leaves. Return `true` if `x` is on the board after this.
- `void addAll(Collection<? extends T> more)` adds them one by one, in order.
- `void copyTo(Collection<? super T> out)` adds the entries to `out`, best first.
- `T takeBest()` removes and returns the best entry, or returns `null` if the board is empty.
- `int size()` is the number of entries.

The program around the class is written for you.
