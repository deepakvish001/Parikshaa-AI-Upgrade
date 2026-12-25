A railway telegraph prints one long tape of fields separated by `;`. A clerk counts what kind each field is. Take the **first** kind that fits:

1. `EMPTY`: no characters at all.
2. `PIN`: exactly 6 digits and the first is not `0`.
3. `NUMBER`: one or more digits, with at most one `-` in front.
4. `STATION`: 2 to 4 letters, all capital.
5. `WORD`: only letters (any length, any case).
6. `CODE`: only letters and digits (here it has at least one of each).
7. `JUNK`: anything else.

**Write the function `read_tape(tape)`.** It returns a tuple of 8 integers: the counts of `EMPTY`, `PIN`, `NUMBER`, `STATION`, `WORD`, `CODE`, `JUNK`, and then the **sum of all `NUMBER` fields** (PINs are not added).

A tape with `m` semicolons has `m + 1` fields.
