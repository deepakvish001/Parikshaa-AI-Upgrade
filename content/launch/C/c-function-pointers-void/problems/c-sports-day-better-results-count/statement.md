A sports day has a race and a long jump. A race result is `struct Result { int time; int fouls; };`: a smaller time is better, and for equal times fewer fouls. In the long jump a longer distance is better. All values can be any `int`.

**Write two functions.**

- `int byResult(const void *a, const void *b)`: the comparator of two `Result`s, better first.
- `size_t edge(const void *base, size_t n, size_t size, const void *key, int (*cmp)(const void *, const void *), int past)`. The array at `base` has `n` elements of `size` bytes, already sorted by `cmp`. With `past = 0` return how many elements come before `key`; with `past = 1` return how many come before `key` or are equal to it.

The program sorts both arrays and calls `edge` for races and for jumps. It prints how many results are better than the asked one, and how many are equal.
