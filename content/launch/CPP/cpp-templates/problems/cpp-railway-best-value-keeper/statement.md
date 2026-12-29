Write the class template `Keeper<T, Compare>`, which remembers only **the best item seen so far**. `Compare` is `std::less<T>` when not given.

- `Keeper(Compare c = Compare())`: store the comparator `c` and start empty.
- `void add(const T& x)`: the first item becomes the best. A later item replaces it only if `c(x, best)` is true.
- `const T& best() const`: the best item (never called on an empty keeper).
- `int changes() const`: how many times the best was set or replaced.

The program makes keepers of different types, some with their own comparator, and also copies one.
