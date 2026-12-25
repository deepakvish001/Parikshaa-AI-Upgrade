A village water office types meter readings by hand, and many are wrong. **Write `int read_meter(const char *s, long long lo, long long hi, long long *value)`.**

A good text is: any number of spaces, then at most one sign `+` or `-`, then one or more digits, then any number of spaces, and nothing else.

- Return `1` if the text is not good.
- Return `2` if the text is good but its number is below `lo` or above `hi`. The number may be far too big for any C type.
- Otherwise put the number in `*value` and return `0`.

A text that is not good gives `1`, however big its digits are. Do not rely on library converters: write the loop yourself.
