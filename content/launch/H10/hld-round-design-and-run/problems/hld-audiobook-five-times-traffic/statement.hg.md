**Ek audiobook library ke sunne wale paanch guna honge aur kharcha bill ka doguna hi ho sakta hai: naya design lautao.** `redesign(need)` likho. Wo `{"chunk_s": c, "edge_gb": e, "servers": s, "shards": d, "file_servers": f}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. Aaj `listeners` log ek saath sunte hain. `today` wo design hai jo unhe sambhalta hai, aur `bill` neeche `cost` wale formula se uska kharcha hai. **`today` khud jaancha nahi jaata**, sirf `bill` ginti me aata hai. Badhne ke baad `L = 5 * listeners`.

- **Chunks.** App audio ko `c` second ke chunks me mangwata hai. Har chunk ke liye wo **ek request** bhejta hai, jo kitaab me sunne wale ki jagah bhi save karti hai: har second `L / c` requests.
- **Audio.** Ek second ka audio `kbps` kilobits hai. Sunne wala ausatan `sitting_s` seconds baad rukta hai, aur tab aadha chunk phenk diya jaata hai. Isliye har second `L * kbps / 1000 * (1 + c / (2 * sitting_s))` megabits bheje jaate hain.
- **Edge.** Sunne walon ke paas ek edge store `e` GB popular kitaabein rakhta hai. `hits` ek list hai, `[gb, percent]`, sizes badhte kram me. Wo aakhri row dekho jiska `gb` `e` se zyada nahi hai: edge audio ka utna hi percent bhejta hai, baaki file servers. Pehli row `[0, 0]` hai.
- **Start.** Pehle chunk ka intezaar file server se `far_ms` aur edge se `near_ms` hai: ausat lo, jisme `near_ms` ka weight edge ka percent ho aur `far_ms` ka baaki percent. Sunne wale ki line ke liye `1000 * c * kbps / line_kbps` ms jodo.

Kuch bhi round nahi hota. Design tab tikta hai jab ye paanchon sach hon:

- `servers`: har second ki requests zyada se zyada `s * server_rps` ka 70%;
- `shards`: har second ki requests zyada se zyada `d * save_rps` ka 70% (har ek ek shard me ek jagah save karti hai);
- `files`: file servers ke har second ke megabits zyada se zyada `f * file_mbps` ka 80%;
- `start`: intezaar zyada se zyada `start_ms`;
- `cost`: `fixed + e * gb_price + s * server_price + d * shard_price + f * file_price` zyada se zyada `2 * bill`.

Ranges: `chunk_s` 2 se 30, `edge_gb` 0 se 1000, `servers` aur `file_servers` 1 se 500, `shards` 1 se 200, poore number. **Jo bhi design tikta hai wo sahi hai.** Tum `simulate` aur `report` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.server_rps`. `hits` me do-do numbers ki rows hain, aur `need.today` ek `Design` hai. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ chunk_s, edge_gb, servers, shards, file_servers }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain, aur `Design` ke fields camelCase me hain: `chunk_s` ka naam `chunkS` hai.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
