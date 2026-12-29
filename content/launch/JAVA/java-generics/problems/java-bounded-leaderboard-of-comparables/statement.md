Write the class `Board<T extends Comparable<? super T>>`, which keeps the `k` best entries. Larger by `compareTo` is better; among equals, the one added earlier stays ahead.

- `Board(int k)`: an empty board with `k` places.
- `boolean add(T x)`: put `x` in its place. If there are then more than `k`, the last leaves. Return `true` if `x` is on the board after this.
- `void addAll(Collection<? extends T> more)`: add them one by one, in order.
- `void copyTo(Collection<? super T> out)`: add the entries to `out`, best first.
- `T takeBest()`: remove and return the best entry, or `null` if empty.
- `int size()`: the number of entries.

The program uses `Produce implements Comparable<Produce>` (by weight only), with subclasses `Pumpkin` and `Melon`, on a pumpkin-only board and an open one.
