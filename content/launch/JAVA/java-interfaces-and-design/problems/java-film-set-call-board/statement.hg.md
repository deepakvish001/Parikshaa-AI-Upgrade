Film set par director ki call crew tak ek call board se pahunchti hai. Har member ko join karte hi agla number (1, 2, 3, ...) milta hai aur wo line ke **end** mein khada hota hai. `call` line mein usi order se jaati hai.

| kind | member kya karta hai |
|---|---|
| `loyal` | har call sunta hai |
| `nap` | ek call sunta hai, agli mein sota hai, uske baad wali sunta hai, aur aise hi |
| `temp k` | apni `k`-th call sunte hi chala jaata hai |
| `relay k` | `temp k` jaisa, par jaate jaate ek naya `relay k` agle free number ke saath join karta hai |

Jo member call ke **dauraan** join kare wo us call ko nahi sunta.

**Class `Board` likho** jisme:

- `int join(String kind, int k)`: member jodta hai aur uska number lautata hai (`loyal` aur `nap` ke liye `k` 0 hai);
- `boolean leave(int id)`: us member ko hatata hai; board par na ho to `false`;
- `void call(IntConsumer heard)`: is call ko sunne wale har member ke liye, line ke order mein, `heard.accept(number)` chalata hai.

Class ke aas paas ka program likha hua hai.
