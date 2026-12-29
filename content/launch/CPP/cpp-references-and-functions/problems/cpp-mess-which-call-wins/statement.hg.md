Do namespaces mein `serve` naam ke kai functions likho taaki table ki har call sahi wale tak pahunche.

Namespace `mess` mein:
- Badle ja sakne wale `int` variable ke liye: usme `1` jodo aur nayi value lautaao.
- Na badle ja sakne wale `int` (`const` variable ya temporary) ke liye: value ka `10` guna.
- `serve(double litres)`: `litres` ka `1000` guna (millilitres).
- `serve(char token)`: capital letter ki jagah: `A` `1`, `B` `2`.
- `serve(const string& dish, int plates)`: `dish` ki length guna `plates`; `plates` default `1`.

Namespace `hostel` mein:
- `serve(int plate, int extra)`: `plate + extra`; `extra` default `2`. Kuch nahi badalta.

`main` likha hua hai aur har request par ek call karta hai:

| line | call | printed |
|---|---|---|
| `1 v` | `int a = v; mess::serve(a)` | result, phir `a` |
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
