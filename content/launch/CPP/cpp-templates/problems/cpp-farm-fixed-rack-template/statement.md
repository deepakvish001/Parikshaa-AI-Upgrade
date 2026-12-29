Write the class template `template <class T, int N> class Rack` with slots `0` to `N - 1`.

- At the start every slot holds `T()` (`0` for numbers, empty string for `string`).
- `put(i, x)`: if `0 ≤ i < N`, store `x` in slot `i` and return `true`; else change nothing and return `false`.
- `get(i, out)`: if `0 ≤ i < N`, set `out` to slot `i` and return `true`; else return `false`.
- `slots()`: return `N`.
- `sum()`: all `N` slots added from slot `0` upwards, as a `T` (strings are joined).
- `best()`: the slot number with the largest value; ties go to the **smallest** slot number.

A copy of a rack is a separate rack. The program uses `Rack<int, 7>` (eggs of `7` hens), `Rack<long long, 100>` (`100` sacks of grain) and `Rack<string, 4>` (names of `4` cows).
