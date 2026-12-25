The hostel warden writes a notice and then edits it many times. She wants every old draft kept, because she may ask to see one again.

**Write `static String edit(String draft, String op, String x, String y)`.** It returns the new draft made from `draft`:
- `up`: all letters capital
- `low`: all letters small
- `add`: the word `x` put at the end
- `swap`: **every** character equal to the character `x` replaced by the character `y`

For `up` and `low` the values of `x` and `y` are `-`; for `add` only `y` is `-`.

The program keeps draft number `0` (the first notice) and one new draft after every edit. The command `show v` prints draft number `v`; your function is not called for it.
