The railway parcel office has address labels such as `Agra,12-B Old Road-282001`: the city, a comma, the street part, and after the **last** `-` the pin code. Some names have changed, and every label must be fixed.

**Write three functions.**

- `string fixAddress(string s, const string& from, const string& to)` replaces every occurrence of `from` with `to`. Occurrences are found from left to right and do not overlap. Text that was just put in is **never searched again**.
- `int pinOf(const string& s)` returns the number after the last `-`.
- `string cityOrder(const string& s, const string& home)` compares the city (everything before the first `,`) with `home` in dictionary order and returns `BEFORE`, `SAME` or `AFTER`.

`main` fixes each label with your first function, then gives the fixed label to the other two, and prints all three results.
