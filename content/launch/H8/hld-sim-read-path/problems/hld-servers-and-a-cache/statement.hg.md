**State library ke online catalogue ka read path design karo: batao kitne app servers aur kitna cache kiraye par lena hai.** `plan(need)` likho. Wo `{"servers": s, "cache_gb": g}` lautata hai. Agar ek bhi design aisa na ho jo teeno zarooratein poori kare, to `None` lautao.

Log kitaabon (titles) ke pages kholte hain. Library ke paas bade database ke paise nahi hain, isliye zyadatar pages cache se aane chahiye. `need` ek dict hai; simulator aise chalta hai:

- **Reads.** `shelves` ek list hai, `[titles, reads]`, sabse zyada padhe jaane wale titles pehle. Ek shelf ke saare `titles` par milakar har second `reads` reads aate hain, aur har title par barabar.
- **Cache.** Ek GB me `titles_per_gb` titles aate hain. Cache `shelves` ke kram me bharta hai. Agar shelf ka sirf ek hissa cache me aaye, to us shelf ke utne hi hisse ke reads ka jawab cache se milta hai. Ye reads **hits** hain, baaki sab **misses**. Kuch bhi round nahi hota.
- **Kaam.** Ek hit par app server ko `hit_ms` ms ka kaam karna padta hai, aur ek miss par `miss_ms` ms ka, kyunki page banana padta hai. Har server me 4 cores hain, yaani wo ek second me 4000 ms kaam kar sakta hai. Servers saara kaam barabar baantte hain.
- **Database.** Har miss database me 1 read hai.

Design tab tikta hai jab ye teeno sach hon:

- `servers`: kaam servers ki kul taakat ka zyada se zyada 70% ho;
- `database`: har second zyada se zyada `db_limit` misses hon;
- `cost`: `servers * server_price + cache_gb * gb_price` zyada se zyada `budget` ho.

Ranges: `servers` 1 se 200, `cache_gb` 0 se 256, poore number. **Jo bhi design tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.titles_per_gb`. `shelves` me do-do numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ servers, cache_gb }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Java ke `Design` me `cache_gb` ka naam `cacheGb` hai.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
