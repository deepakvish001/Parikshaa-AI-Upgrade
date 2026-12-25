A warehouse shelf has `n` places. The clerk keeps two rows for it: a row of weights (`int`) and a row of crates. A crate is `struct Crate { char code[12]; int qty; }`. A turn takes the places `l` to `r` of one row and moves everything `k` places to the left; what falls off at `l` comes back in at `r`.

**Write two functions that work for any type of item.**
- `void swapBytes(void *a, void *b, size_t size)` exchanges two items of `size` bytes.
- `void rotateLeft(void *base, size_t n, size_t size, size_t k)` turns the `n` items that start at `base` left by `k` places. `k` can be much larger than `n`. `n` is at least 1.

`main` is written for you. After every turn it prints what is now at place `l`, and at the end both rows.
