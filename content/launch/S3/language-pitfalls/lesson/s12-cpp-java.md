**C++:**

- Signed overflow is UB. Do not count on wrap-around: the optimiser may remove a check that relies on it.
- `int(1e9) * 2` just fits; `* 3` overflows. Widen before multiplying, and start `accumulate` with `0LL`.
- On an empty `v`, `i < v.size() - 1` breaks: `v.size() - 1` wraps to a huge unsigned number. Write `i + 1 < (int) v.size()`.
- In a loop with `erase`, update the iterator: `it = v.erase(it);`, also for `map` and `set`. After `push_back`, old iterators and references may be invalid.
- `map[]` has a side effect: it inserts a missing key. Read with `count` or `find`.
- `abs(INT_MIN)` is UB; `==` on 2 `char` arrays compares addresses.

**Java:**

- `int` and `long` wrap around by a defined rule: easier to debug, just as wrong.
- In `long l = a * b`, the product overflows in `int` first. Write `(long) a * b`.
- `Math.abs(Integer.MIN_VALUE)` is negative: -2147483648.
- A remove inside a for-each throws `ConcurrentModificationException`, or quietly skips an element. Use `it.remove()` or `removeIf`.
- `==` on `Integer`, `String` and arrays compares references; the Integer cache hides this from -128 to 127.
- `Math.floorMod` gives a residue from 0 to m - 1 for a positive m.

**Both:** `%` keeps the sign of the left side, and `0.1 + 0.2 == 0.3` is false.
