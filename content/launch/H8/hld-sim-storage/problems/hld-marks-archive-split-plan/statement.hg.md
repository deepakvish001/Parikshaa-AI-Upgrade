**Ek school board ke marks archive ke liye plan banao ki aane wale saalon me kitne shards chalenge: shuru me kitne, ant me kitne, aur kis saal ke baad ginti badlegi.** `plan(need)` likho. Wo `{"now": a, "later": b, "split_year": y}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. Plan saal 1 se `years` tak ka hai. Simulator aise chalta hai, bina kisi rounding ke:

- **Growth.** Saal `k` me archive me `gb_first + (k - 1) * gb_year` GB hote hain, aur peak par, result ke din, har second `rps_first + (k - 1) * rps_year` lookups.
- **Shards.** Saal 1 se `split_year` tak `now` shards chalte hain, uske baad ke saare saal `later` shards. Data aur lookups us saal ke shards me barabar bantte hain.
- **Split.** Student ke marks shard `id % shards` par hote hain. Badlaav saal `split_year` ke ant me hota hai, aur move hone wala hissa usi saal ke GB par gina jaata hai. Jis `id` ke liye `id % now` aur `id % later` barabar hon, uska data apne hi shard par rehta hai. Har `lcm(now, later)` ids me aisi `min(now, later)` hoti hain (`lcm` matlab least common multiple). Isliye `min(now, later) / lcm(now, later)` hissa wahin rehta hai, aur baaki data move hota hai.
- **Split nahi.** `split_year` agar `years` ya zyada ho to badlaav kabhi nahi aata: `later` use nahi hota aur 0 GB move hote hain.

Design tab tikta hai jab ye chaaron sach hon:

- `size`: har saal ek shard `shard_gb` ka zyada se zyada 80% rakhe;
- `load`: har saal ek shard ko `shard_rps` ke zyada se zyada 70% lookups har second milein;
- `moved`: zyada se zyada `move_gb` GB move hon;
- `cost`: ek shard ka ek saal ka kharch `price` rupees hai; saare saalon ke saare shards ka kul kharch zyada se zyada `budget` ho.

Ranges: `now` aur `later` 1 se 64, `split_year` 1 se 10, poore number; `later`, `now` ke barabar ya usse kam bhi ho sakta hai. **Jo bhi design tikta hai wo sahi hai.** Simulator pehle se diya hua hai, tumhare function ke theek neeche; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.gb_first`. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ now, later, split_year }` ya `null` lautao.
- `lcm(a, b)` teeno languages me pehle se likha hua hai.
- Java me `simulate`, `report` aur `lcm` `Simulator` ke andar hain.
- Java ke `Design` me `split_year` ka naam `splitYear` hai.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
