**Chhote sheher ke akhbaar ki site ke servers design karo: batao kitne servers kiraye par lene hain, aur har ek par kitne workers chalane hain.** `plan(need)` likho. Wo `{"servers": s, "workers": w}` lautata hai. Agar ek bhi design aisa na ho jo paancho zarooratein poori kare, to `None` lautao.

Ek second me kul `public` baar articles khulte hain; ye sabke liye ek jaise hain. Usi ek second me subscribers apne pages `members` baar kholte hain. Unme unka naam aur saved khabrein hoti hain, isliye **member page kabhi cache nahi hota**. `need` ek dict hai; simulator aise chalta hai:

- **Memory.** Har server me `ram_mb` MB hai. Har worker `worker_mb` leta hai. **Workers ke baad jo khaali bachta hai wahi us server ka article cache hai.** Agar wo maujood memory se zyada lein, to khaali memory 0 maani jaati hai.
- **Cache.** `hits` ek list hai, `[mb, percent]`, sizes badhte kram me. Maan lo `f` MB khaali hai. Wo aakhri row dekho jiska `mb`, `f` se zyada nahi hai: utne percent articles hits hain. Pehli row `[0, 0]` hai. Ye percent `servers` par nirbhar nahi hai.
- **Kaam.** Worker ek baar me ek page banata hai: hit `hit_ms` leta hai, koi bhi doosra article `miss_ms`, member page `member_ms`. Saare pages sabhi servers ke sabhi workers me barabar bantte hain. `busy` = ek second me aane wala kul kaam (ms) `/ (servers * workers * 1000)`.
- **Database.** Jo article hit nahi hai wo 1 query karta hai. Member page `member_queries` karta hai.

Design tab tikta hai jab ye paancho sach hon:

- `memory`: `workers * worker_mb` zyada se zyada `ram_mb` ho;
- `workers`: `busy` zyada se zyada 70% ho;
- `database`: har second zyada se zyada `db_limit` queries hon;
- `member_time`: `member_ms / (1 - busy)` zyada se zyada `member_limit_ms` ho; `busy` 1 ya zyada ho to ye fail hai;
- `cost`: `servers * server_price` zyada se zyada `budget` ho.

Ranges: `servers` 1 se 200, `workers` 1 se 64, poore number. Kuch bhi round nahi hota. **Jo bhi design tikta hai wo sahi hai.** Neeche ke program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.ram_mb`. `hits` me do-do numbers ki rows hain. Sirf `public` ka naam alag hai, `need.public_`, kyunki wahan wo ek reserved word hai. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ servers, workers }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
