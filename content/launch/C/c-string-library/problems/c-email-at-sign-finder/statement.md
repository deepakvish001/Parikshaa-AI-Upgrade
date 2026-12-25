The office mail desk gets `t` addresses typed by visitors. An address is **good** when all of these hold:

- it has exactly one `@`, with at least one character before it;
- there is a `.` somewhere after the `@`;
- the last `.` has at least one character between the `@` and itself, and at least one character after it.

**Write `int split_address(const char *s, int *at, int *dot)`.** For a good address it stores the index of the `@` in `*at`, the index of the last `.` in `*dot`, and returns `1`. Otherwise it returns `0`. Indexes start at `0`.

The program around it prints the three pieces of a good address: the user (before the `@`), the domain (between the `@` and the last `.`) and the ending (after the last `.`).
