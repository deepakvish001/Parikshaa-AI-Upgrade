Mess ke computer mein `serve` naam ke kai functions hain. Program unhe kai tareekon se call karta hai, aur har tareeka sahi wale tak pahunchna chahiye.

**Ye functions likho.**

Namespace `mess` mein:

- Aise `int` variable ke liye jise badal sakte hain: usme `1` jodo aur nayi value return karo.
- Aise `int` ke liye jise badal nahi sakte (`const` variable ya temporary value): value guna `10` return karo.
- `serve(double litres)`: dal. Millilitres return karo, yaani `litres` guna `1000`.
- `serve(char token)`: capital letter ki jagah return karo: `A` `1` hai, `B` `2`.
- `serve(const string& dish, int plates)`: `dish` ki length guna `plates` return karo. `plates` na diya ho to wo `1` hai.

Namespace `hostel` mein:

- `serve(int plate, int extra)`: `plate + extra` return karo. `extra` na diya ho to wo `2` hai. Ye kuch nahi badalta.

`main` likha hua hai. Har request ke liye wo neeche ki table ka ek call karta hai aur result print karta hai.

| line | call | print |
|---|---|---|
| `1 v` | `int a = v; mess::serve(a)` | result, phir `a` |
| `2 v` | `const int a = v; mess::serve(a)` | result |
| `3 v` | `mess::serve(v + 0)` | result |
| `4 h` | `mess::serve(h / 2.0)` | result |
| `5 c` | `char c` padha; `mess::serve(c)` | result |
| `6 c` | `char c` padha; `mess::serve(c + 1)` | result |
| `7 v` | `short a = v; mess::serve(a)` | result |
| `8 s` | `mess::serve(s)` | result |
| `9 s p` | `mess::serve(s, p)` | result |
| `10 v` | `hostel::serve(v)` | result |
| `11 v e` | `hostel::serve(v, e)` | result |
