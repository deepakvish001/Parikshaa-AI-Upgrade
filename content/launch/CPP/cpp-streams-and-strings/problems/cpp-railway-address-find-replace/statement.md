Write three functions on address labels such as `Agra,12-B Old Road-282001`: the city, a comma, the street part, and after the **last** `-` the pin code.

- `string fixAddress(string s, const string& from, const string& to)`: replace every occurrence of `from` with `to`. Occurrences are found left to right and do not overlap. Text just put in is **never searched again**.
- `int pinOf(const string& s)`: the number after the last `-`.
- `string cityOrder(const string& s, const string& home)`: compare the city (everything before the first `,`) with `home` in dictionary order and return `BEFORE`, `SAME` or `AFTER`.

`main` fixes each label with the first function, gives the fixed label to the other two, and prints all three results.
