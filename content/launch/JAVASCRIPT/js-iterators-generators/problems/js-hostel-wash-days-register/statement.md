In a hostel, a room gets the washing machine on day `first`, then every `gap` days, up to day `last`. The machine is closed on every day that is a multiple of `off`, and such a day is skipped.

**Write the generator function `washDays(first, gap, off, last, note)`.** It yields the washing days in order. It also keeps the register through `note`:

- it calls `note("open")` when its work starts, which is at the first `next()`, not when the generator is made;
- it calls `note("close")` when a `next()` finds no more days.

The driver keeps generators in slots `0`, `1`, `2`: `make s` creates one (and prints `made`), `next s` calls `next()` once, `rest s k` calls `next()` until it has `k` days or no day is left.
