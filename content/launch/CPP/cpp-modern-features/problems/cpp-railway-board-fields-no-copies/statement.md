A railway station stores every board line as one `string`, such as `__12051_|Pune__||on_time`. Fields are separated by `|`, and `_` is used as padding.

**Write `trimmed` and `fields`, which return views and never copies.**

- `string_view trimmed(string_view s)` drops all `_` from the start and the end of `s`. Padding inside stays.
- `vector<string_view> fields(string_view line)` splits `line` at every `|` and trims each part.

A line with `k` separators has `k + 1` fields, so empty fields count. Every view, **also an empty one**, must point into the characters of the line you were given. The program around your code checks this, prints `copy` if it is not so, and stops. It keeps the lines alive and uses your views much later.
