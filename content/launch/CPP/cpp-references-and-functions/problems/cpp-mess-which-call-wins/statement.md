The mess computer has many functions with one name, `serve`. The program calls them in several ways, and each way must reach the right one.

**Write these functions.**

In namespace `mess`:

- For an `int` variable that may be changed: add `1` to it and return its new value.
- For an `int` that may not be changed (a `const` variable or a temporary value): return the value times `10`.
- `serve(double litres)`: dal. Return the number of millilitres, `litres` times `1000`.
- `serve(char token)`: return the place of the capital letter: `A` is `1`, `B` is `2`.
- `serve(const string& dish, int plates)`: return the length of `dish` times `plates`. When `plates` is not given it is `1`.

In namespace `hostel`:

- `serve(int plate, int extra)`: return `plate + extra`. When `extra` is not given it is `2`. It changes nothing.

`main` is written for you. For each request it makes one call from the table below and prints the result.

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
