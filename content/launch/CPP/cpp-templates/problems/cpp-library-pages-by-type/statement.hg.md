Library ka computer records kai shapes mein rakhta hai: saada page number, title, record ka pointer jo gayab bhi ho sakta hai, records ki shelf, records ka pair, aur shapes ke andar shapes.

**Class template `Pages<T>` likho** jisme do static functions hon, `static long long total(const T& x)` aur `static std::string label()`:

| `T` | `total(x)` | `label()` |
|---|---|---|
| koi bhi number type (general case) | `x` | `num` |
| `std::string` | title ki length | `title` |
| `U*` | `x` null ho to `0`, warna `*x` ka total | `ptr(L)` |
| `std::vector<U>` | elements ke totals ka jod | `shelf(L)` |
| `std::pair<A, B>` | `first` ka total aur `second` ka total | `pair(LA,LB)` |

Yahan `L`, `LA` aur `LB`, `U`, `A` aur `B` ke labels hain. Shape kitni bhi gehri ho sakti hai.

Iske aas paas ka program likha hua hai: wo records banata hai aur har ek par `Pages<T>` call karta hai.
