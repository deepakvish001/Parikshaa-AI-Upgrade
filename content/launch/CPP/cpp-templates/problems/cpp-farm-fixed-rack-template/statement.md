A farm has racks with a fixed number of slots: a rack for the eggs of `7` hens, a rack of `100` sacks of grain, and a rack with the names of `4` cows. The number of slots is part of the rack's type.

**Write the class template `template <class T, int N> class Rack`** with slots `0` to `N - 1`:
- at the start every slot holds `T()` (`0` for numbers, the empty string for `string`)
- `put(i, x)`: if `0 ≤ i < N`, store `x` in slot `i` and return `true`; else change nothing and return `false`
- `get(i, out)`: if `0 ≤ i < N`, set `out` to slot `i` and return `true`; else return `false`
- `slots()`: return `N`
- `sum()`: all `N` slots added from slot `0` upwards, as a `T` (strings are joined)
- `best()`: the number of the slot with the largest value; if several are largest, the **smallest** slot number

A copy of a rack is a separate rack. The program around the class is written for you. Its racks are `Rack<int, 7>`, `Rack<long long, 100>` and `Rack<string, 4>`.
