**Write two functions that work for any type of item.**
- `void swapBytes(void *a, void *b, size_t size)` exchanges two items of `size` bytes.
- `void rotateLeft(void *base, size_t n, size_t size, size_t k)` turns the `n` items that start at `base` left by `k` places. What falls off at the front comes back in at the end. `k` can be much larger than `n`. `n` is at least 1.

They are used on two rows of a shelf: weights (`int`) and crates, `struct Crate { char code[12]; int qty; }`. A turn takes places `l` to `r` of one row and rotates them.

`main` is written for you. After every turn it prints what is now at place `l`, and at the end both rows.
