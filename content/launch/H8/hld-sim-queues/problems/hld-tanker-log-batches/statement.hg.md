**Sheher ke water tankers ke GPS logs likhne wala writer design karo: batao kitne logs par batch full maana jaayega, batch zyada se zyada kitni der khula rahega, aur kitne writers chalenge.** `plan(need)` likho. Wo `{"batch": b, "wait_ms": w, "writers": k}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. `hours` list hai, `[rate, count]`: din ke `count` ghante har second `rate` logs aate hain. Simulator har row ko alag se dekhta hai:

- **Aana.** Har `1000 / rate` ms par ek log aata hai, exact.
- **Close.** Pehla log time 0 par batch kholta hai. Batch tab close hota hai jab usme `b` logs hon ya `w` ms beet jaayein, jo pehle ho. Theek `w` ms par aaya log bhi usi me hai. Yaani batch me `n = min(b, floor(rate * w / 1000) + 1)` logs hote hain. `n` agar `b` hai to wo `(b - 1) * 1000 / rate` ms baad close hota hai, aur `n` chhota ho to `w` ms baad. Agla log agla batch kholta hai.
- **Likhna.** Batch storage me ek hi write me jaata hai. Usme `write_ms = fixed_ms + n * log_us / 1000` lagte hain. Writer ke khaali hone ka intezaar nahi gina jaata.
- **Ginti.** Har second `rate / n` batches aate hain. `busy = (rate / n) * write_ms / (1000 * k)`. Row din me `count * 3600 * rate / n` writes karti hai; ye ginti exact hai, poora number na ho tab bhi.

`floor` ke siwa upar kuch bhi round nahi hota. Design tab tikta hai jab ye chaaron sach hon:

- `delay`: har row me close hone ka time plus `write_ms` zyada se zyada `limit_ms` ho;
- `lost`: har row me `n` zyada se zyada `max_lost` ho (jo batch likha nahi gaya wo crash me kho jaata hai);
- `busy`: har row me `busy` zyada se zyada 80% ho;
- `cost`: `k * writer_price` plus din ke saare writes `* write_price / 1000000` zyada se zyada `budget` ho.

Ranges: `batch` 1 se 500, `wait_ms` 0 se 5000, `writers` 1 se 100, poore number. **Jo bhi design tikta hai wo sahi hai.** Program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.limit_ms`. `hours` me do-do numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ batch, wait_ms, writers }` ya `null` lautao.
- `simulate` ke results exact hain: `delay`, `busy` aur `cost` class `Frac` ke hain, jo program me likhi hai.
- Java me design ke `wait_ms` ka naam `waitMs` hai, aur `simulate` aur `report` `Simulator` ke andar hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
