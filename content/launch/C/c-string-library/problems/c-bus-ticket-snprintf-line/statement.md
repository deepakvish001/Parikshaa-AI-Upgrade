A bus ticket machine prints one line for a passenger: the seat number in at least two digits, a space, the name, a colon, a space, and the stops joined by `>`. For example `07 Asha: Pune>Nashik`. The paper roll is short, so the line buffer holds only `size` bytes.

**Write `int route_line(char *out, int size, int seat, const char *name, int k, char *stop[])`.**

- Store in `out` the first `size - 1` characters of the line (the whole line if it is shorter), then `'\0'`. Never write at `out[size]` or later.
- Return the length of the **whole** line, even when only a part of it fitted.

A stop can be cut in the middle. `main` prints your result and checks the bytes after the buffer; it is written for you.
