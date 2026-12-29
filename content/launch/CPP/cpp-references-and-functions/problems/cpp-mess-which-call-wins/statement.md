Write several functions named `serve` in two namespaces so that every call in the table reaches the right one.

In namespace `mess`:
- For a changeable `int` variable: add `1` to it and return its new value.
- For an `int` that may not be changed (a `const` variable or a temporary): return the value times `10`.
- `serve(double litres)`: return `litres` times `1000` (millilitres).
- `serve(char token)`: the place of the capital letter: `A` is `1`, `B` is `2`.
- `serve(const string& dish, int plates)`: length of `dish` times `plates`; `plates` defaults to `1`.

In namespace `hostel`:
- `serve(int plate, int extra)`: return `plate + extra`; `extra` defaults to `2`. It changes nothing.

`main` is written and makes one call per request:

| line | call | printed |
|---|---|---|
| `1 v` | `int a = v; mess::serve(a)` | result, then `a` |
| `2 v` | `const int a = v; mess::serve(a)` | result |
| `3 v` | `mess::serve(v + 0)` | result |
| `4 h` | `mess::serve(h / 2.0)` | result |
| `5 c` | `char c` read; `mess::serve(c)` | result |
| `6 c` | `char c` read; `mess::serve(c + 1)` | result |
| `7 v` | `short a = v; mess::serve(a)` | result |
| `8 s` | `mess::serve(s)` | result |
| `9 s p` | `mess::serve(s, p)` | result |
| `10 v` | `hostel::serve(v)` | result |
| `11 v e` | `hostel::serve(v, e)` | result |
