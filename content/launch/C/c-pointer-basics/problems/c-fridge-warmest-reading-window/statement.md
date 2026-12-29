**Write two functions** for a temperature log of `n` readings that **must never be changed**. It is asked `q` times about hours `l` to `r`.

- `const int *warmest(const int *first, const int *last)` gets pointers to the first and last reading of the window, both included. It returns a pointer to the largest reading there; if it appears more than once, to its earliest place.
- `void add_to(long long *const total, const int *value)` adds `*value` to `*total`.

The `main` written for you prints the hour and value you found, and the running total of the found values.
