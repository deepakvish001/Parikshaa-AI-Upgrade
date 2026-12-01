**"`ms.erase(x)` removes 1 copy."** It removes every copy. Use `ms.erase(ms.find(x))` after checking `find` is not `end()`.

**"`std::lower_bound` is O(log n) on any sorted range."** Only with random-access iterators, as in a `vector`. On a `set` it is O(n).

**"`lower_bound(x)` gives the largest value ≤ x."** It gives the smallest value ≥ x. For ≤ x, step back once from `upper_bound(x)`.

**"`floorKey` always has an answer."** Below the smallest key it returns `null`, and putting that into an `int` throws.

**"A `TreeSet` with my comparator keeps all my objects."** If it compares students by marks only, 2 students with equal marks are 1 key, and the 2nd `add` is ignored. Break ties with a unique field, such as the roll number. A C++ `set` behaves the same.

**"Counting the keys in [a, b] is O(log n)."** Walking from bound to bound is O(log n + k).

**"An ordered map is too slow for contests."** For n = 2 · 10^5 it takes under 20 steps per call: slower than a hash map by a constant factor only.
