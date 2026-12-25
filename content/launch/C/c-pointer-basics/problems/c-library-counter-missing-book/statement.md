A library counter keeps `n` slots. Slot `i` holds a book number and how many copies of it are on the shelf. Students ask for books by number, one after another.

**Write two functions.**

- `int *find_copies(const int *ids, int *copies, int n, int id)` returns a pointer to the copies count of the **first** slot whose book number is `id`. If no slot has it, it returns `NULL`.
- `int lend(int *count)` returns `-1` if `count` is `NULL`. If `*count` is `0` it returns `0` and changes nothing. Otherwise it takes one copy away and returns `1`.

The `main` written for you calls them for every request and prints the answer.
