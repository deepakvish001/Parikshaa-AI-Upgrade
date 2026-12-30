**Ek state ke zameen ke records ka store design karo: batao kaunsi machine kiraye par leni hai aur records ko kitne shards me baantna hai.** `plan(need)` likho. Wo `{"machine": i, "shards": s}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. Har shard apni alag machine par chalta hai, aur saari machines ek hi type ki hain. `machines` me har type `[gb, writes, price]` hai: disk GB me, ek machine har second kitne writes le sakti hai, aur uska daam rupees me. `machine` is list me number hai, 0 se. Simulator aise chalta hai, bina kisi rounding ke:

- **Data.** Aaj `gb_now` GB hai aur har saal `gb_year` GB aur badhta hai. Design ko `years` saal chalna hai, isliye `data = gb_now + gb_year * years`.
- **Sabse bada shard.** Districts barabar nahi hain. Data barabar bantta to har shard ko `data / shards` milta; sabse bade shard me iska `big_percent` percent hota hai: `data / shards * big_percent / 100` GB.
- **Sabse busy shard.** Peak par kul `writes` writes har second aate hain. Sabse busy shard barabar hisse ka nahi, uske `hot_percent` percent ka bojh leta hai: `writes / shards * hot_percent / 100`.
- **Ek shard.** `shards` 1 ho to baantne ko kuch nahi: wahi saara data rakhta hai aur saare writes leta hai, aur dono percent 100 maane jaate hain.
- **Owner search.** Maalik ke naam se search har shard se poochta hai aur jawab jodta hai. Isme `find_ms + ask_ms * shards` ms lagte hain, 1 shard par bhi.

Design tab tikta hai jab ye chaaron sach hon:

- `size`: sabse bada shard machine ki disk (`gb`) ka zyada se zyada 75% bhare;
- `writes`: sabse busy shard utne writes ka zyada se zyada 60% le jitne uski machine har second le sakti hai;
- `search`: owner search zyada se zyada `limit_ms` le;
- `cost`: `shards * price` zyada se zyada `budget` ho.

Ranges: `machine` list me ek jagah, `shards` 1 se 200, poore number. **Jo bhi design tikta hai wo sahi hai.** Simulator pehle se diya hua hai, tumhare function ke theek neeche; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.gb_now`. `machines` `Machine` ki list hai, jisme `gb`, `writes` aur `price` hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai, aur `machines` me `[gb, writes, price]` wali rows hain. `{ machine, shards }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
