Write two generic methods that work on both a `String[]` and an `Integer[]`:

- `static <T> void swap(T[] items, int i, int j)`: exchange the items at indexes `i` and `j` (from `0`).
- `static <T> int count(T[] items, T wanted)`: how many places hold an item **equal in value** to `wanted`.

The two arrays of `n` places are a call sheet of actor names and a rack of costume numbers, and the same one may appear many times. `main` is written; its commands count places from `1` and pass the right index.
