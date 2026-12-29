Class template `Pages<T>` likho, `static long long total(const T& x)` aur `static std::string label()` ke saath, jo kisi bhi gehrai tak nested records par chale.

| `T` | `total(x)` | `label()` |
|---|---|---|
| koi number type (general case) | `x` | `num` |
| `std::string` | title ki length | `title` |
| `U*` | `x` null ho to `0`, warna `*x` ka total | `ptr(L)` |
| `std::vector<U>` | elements ke totals ka sum | `shelf(L)` |
| `std::pair<A, B>` | `first` ka total plus `second` ka total | `pair(LA,LB)` |

`L`, `LA` aur `LB` `U`, `A` aur `B` ke labels hain.

Program records banata hai aur har ek par `Pages<T>` call karta hai.
