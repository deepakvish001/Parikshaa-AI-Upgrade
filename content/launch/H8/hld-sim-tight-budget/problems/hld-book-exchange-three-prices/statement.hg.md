**Purani kitaabon ke ek exchange ka database chhota pad gaya hai: machine ka size, replicas ki ginti aur cache aise chuno ki ek hi budget me har zaroorat poori ho.** `plan(need)` likho. Wo `{"size": z, "replicas": r, "cache_gb": g}` lautata hai. Agar ek bhi design aisa na ho jo chaaron zarooratein poori kare, to `None` lautao.

Peak par har second `pages` book pages, `searches` aur `writes` aate hain.

- **Machine.** `machines` ek list hai, `[units, price]`, chhoti se badi. `size` usme jagah hai, 0 se. Ek machine har second `units` unit kaam kar sakti hai.
- **Cache.** `hits` ek list hai, `[gb, percent]`. Un rows me se aakhri lo jinka `gb` `cache_gb` se zyada nahi hai. Uska percent batata hai ki kitne percent **pages** cache se aate hain. Searches kabhi cache se nahi aate.
- **Copies.** Primary aur `replicas` milkar `1 + replicas` copies hain, **sab ek hi size ki**. Wo baaki pages (1 unit har ek) aur saare searches (`search_units` har ek) barabar baant leti hain. **Har copy saare writes karti hai** (`write_units` har ek).
- Copy ka `busy` = uska ek second ka kaam ÷ `units`.
- **Read time.** Cache se page 1 ms leta hai. Baaki har page, aur har search, `1 + db_ms / (1 - busy)` ms leta hai. `busy` 1 ya zyada ho to copies saath nahi de paati aur `read_time` fail hai.
- **Lag.** 1 ya zyada replicas hon to naya write replicas par `apply_ms / (1 - w)` ms baad dikhta hai. Yahan `w` = sirf writes ka kaam ÷ `units`.

Kuch bhi round nahi hota. Design tab tikta hai jab ye chaaron sach hon:

- `database`: `busy` zyada se zyada 75% ho;
- `read_time`: saare pages aur searches ka ausat zyada se zyada `limit_ms` ho;
- `lag`: 0 replicas hon, ya `w` 1 se kam ho aur lag zyada se zyada `lag_limit_ms` ho;
- `cost`: `(1 + replicas) * price + cache_gb * gb_price` zyada se zyada `budget` ho.

Ranges: `size` `machines` me ek jagah, `replicas` 0 se 20, `cache_gb` 0 se 512, poore number. **Jo bhi design tikta hai wo sahi hai.** Tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.search_units`. `machines` aur `hits` dono me do-do numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ size, replicas, cache_gb }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain, aur `Design` me `cache_gb` ka naam `cacheGb` hai.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
