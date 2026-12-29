Class `Board` likho, jo director ki calls members ki line mein bheje. Har member ko join par agla number (1, 2, 3, ...) milta hai aur wo line ke **ant** mein khada hota hai.

| kind | member kya karta hai |
|---|---|
| `loyal` | har call sunta hai |
| `nap` | ek call sunta hai, agli mein sota hai, uske baad wali sunta hai, waise hi |
| `temp k` | apni `k`-vi call sunte hi nikal jaata hai |
| `relay k` | `temp k` jaisa, par nikalte waqt agle free number wala naya `relay k` join hota hai |

Call ke **beech** join hua member wo call nahi sunta.

- `int join(String kind, int k)`: member jodo, number lautaao (`loyal` aur `nap` ke liye `k` 0).
- `boolean leave(int id)`: member hatao; board par na ho to `false`.
- `void call(IntConsumer heard)`: is call ko sunne wale har member ke liye line order mein `heard.accept(number)` chalao.
