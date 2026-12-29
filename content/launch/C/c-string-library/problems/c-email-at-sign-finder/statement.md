**Write `int split_address(const char *s, int *at, int *dot)`.** An email address is **good** when all of these hold:

- exactly one `@`, with at least one character before it;
- a `.` somewhere after the `@`;
- the last `.` has at least one character between the `@` and itself, and at least one after it.

For a good address store the index of the `@` in `*at`, the index of the last `.` in `*dot`, and return `1`. Otherwise return `0`. Indexes start at `0`.

The program calls it for `t` addresses and prints the part before the `@`, the part between `@` and the last `.`, and the part after the last `.`.
