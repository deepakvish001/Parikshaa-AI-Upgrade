A railway station has record boards. Each board remembers only **the best item seen so far**, and every board has its own meaning of "best".

**Write the class template `Keeper<T, Compare>`**, where `Compare` is `std::less<T>` when it is not given:

- `Keeper(Compare c = Compare())` stores the comparator object `c` and starts empty.
- `void add(const T& x)`: the first item becomes the best. A later item replaces the best only if `c(x, best)` is true.
- `const T& best() const` returns the best item (it is never called on an empty board).
- `int changes() const` returns how many times the best was set or replaced.

The program around it is written for you: it makes boards of different types, some with their own comparator, and also copies a board.
