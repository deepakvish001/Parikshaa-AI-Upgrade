A film unit has two lists of `n` places each. The **call sheet** holds actor names (`String[]`). The **costume rack** holds costume numbers (`Integer[]`). The same actor or number may appear many times.

**Write two generic methods** that work on both arrays:

- `static <T> void swap(T[] items, int i, int j)`: exchange the items at indexes `i` and `j` (counted from `0`).
- `static <T> int count(T[] items, T wanted)`: how many places hold an item **equal in value** to `wanted`.

`main` is written for you. Its commands count places from `1` and pass the right index to your method.
