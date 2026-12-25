A festival street has a strip of `n` bulbs, numbered `0` to `n - 1`, all off at first. To save memory the controller keeps **one bit per bulb** in an array of `uint32_t`: bulb `i` is bit `i % 32` of word `i / 32`.

**Write two functions:**
- `void apply(uint32_t *w, char op, int l, int r)` changes bulbs `l` to `r` (both included): `S` switches them on, `C` switches them off, `T` flips each one.
- `int is_on(const uint32_t *w, int i)` returns `1` if bulb `i` is on, else `0`.

The program around them is written for you. It prints every answer of `is_on`, and at the end the number of bulbs that are on, counted from your array. There can be many long ranges, so think about how much work one command does.
