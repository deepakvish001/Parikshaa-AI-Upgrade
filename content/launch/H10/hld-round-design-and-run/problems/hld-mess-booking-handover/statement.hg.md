**Doosri team tumhe hostel mess booking system ka apna design saunpti hai: uske paanch numbers me se zyada se zyada teen badlo taaki har zaroorat poori ho.** `mend(need)` likho. Wo poora naya design `{"servers": s, "pool": p, "cache_s": c, "replicas": r, "cores": k}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai, aur `need["design"]` saunpa hua design hai. Booking khulte hi har second `views` menu views aur `bookings` bookings aati hain.

- **App servers.** Har view aur har booking ek request hai. Ek server har second `server_rps` requests le sakta hai.
- **Menu cache.** Menu ke `pages` pages hain. **Har** server har page ki apni copy `c` seconds rakhta hai. Isliye database ko har second `s * pages / c` page reads milte hain, par `views` se zyada kabhi nahi. `c = 0` ho to har view ek read hai.
- **Database.** Ek primary aur `r` replicas, har machine me `k` cores. Ek core har second 1000 ms kaam karta hai. Ek booking primary par `write_ms` ms ka kaam hai **aur har replica par bhi utna hi kaam dobara**. Ek page read ek machine par `read_ms` ms ka kaam hai: replicas saare reads barabar baantti hain; `r = 0` ho to primary unhe karta hai.
- **Connections.** Har server har database machine se `p` connections khule rakhta hai. Har machine, primary ho ya replica, `k * core_conns` ki ijaazat deti hai. Har booking primary ka ek connection `write_ms` ms ke liye leti hai; connections ke hisaab me page reads nahi gine jaate.

Kuch bhi round nahi hota. Design tab tikta hai jab ye paanchon sach hon:

- `servers`: har second ki requests zyada se zyada `s * server_rps` ka 75%;
- `connections`: `s * p` zyada se zyada `k * core_conns` ho, aur `bookings * write_ms` zyada se zyada `1000 * s * p` ka 80%;
- `database`: kisi machine par har second `1000 * k` ms ke 70% se zyada kaam na ho;
- `cost`: `s * server_price + (1 + r) * k * k * core_price` zyada se zyada `budget` ho;
- `changes`: paanch me se zyada se zyada teen numbers `need["design"]` se alag hon.

Ranges: `servers` 1 se 60, `pool` 1 se 50, `cache_s` 0 se `fresh_s`, `replicas` 0 se 8, `cores` 1 se 64, poore number. **Jo bhi design tikta hai wo sahi hai**, purana bhi, agar wo tikta ho. Tum `simulate` aur `report` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.server_rps`. `need.design` ek `Design` hai. `Design` lautao, ya jab aisa koi change na mile to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ servers, pool, cache_s, replicas, cores }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain, aur `Design` me `cache_s` ka naam `cacheS` hai.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
