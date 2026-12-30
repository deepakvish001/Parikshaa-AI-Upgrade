**College ki timetable site ka read path design karo: batao kitne app servers, kitna cache aur kitni database replicas kiraye par leni hain.** `plan(need)` likho. Wo `{"servers": s, "cache_gb": g, "replicas": r}` lautata hai. Agar ek bhi design aisa na ho jo chaaron zarooratein poori kare, to `None` lautao.

`need` ek dict hai: peak par har second `reads` aur `writes` aate hain. Simulator aise chalta hai:

- **App servers.** Saari requests, `reads + writes`, sabhi `servers` me barabar bantti hain. Ek server har second `server_rps` requests le sakta hai.
- **Cache.** `hits` ek list hai, `[gb, percent]`, sizes badhte kram me. Wo aakhri row dekho jiska `gb`, `g` se zyada nahi hai: `g` GB ka cache utne percent reads ka jawab deta hai. Pehli row `[0, 0]` hai.
- **Database.** Baaki reads replicas ke paas jaate hain, barabar bant kar. **Har replica saare writes bhi leti hai.** `0` replicas hon to akela primary hi writes aur ye reads, dono leta hai. Ek database machine har second `db_rps` le sakti hai. Uska `busy = load / db_rps` hai.
- **Read time.** Cache se read `2` ms leta hai. Database se read `2 + db_ms / (1 - busy)` ms leta hai.

Design tab tikta hai jab ye chaaron sach hon:

- `servers`: kisi app server par `server_rps` ke 70% se zyada load na ho;
- `database`: `busy` zyada se zyada 80% ho;
- `read_time`: saare reads (cache aur database dono wale) ka ausat samay zyada se zyada `limit_ms` ho; `busy` 1 ya zyada ho to ye fail hai;
- `cost`: `servers * server_price + g * gb_price + replicas * replica_price` zyada se zyada `budget` ho.

Ranges: `servers` 1 se 500, `cache_gb` 0 se 512, `replicas` 0 se 50, poore number. Kuch bhi round nahi hota. **Jo bhi design tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.server_rps`. `hits` me do-do numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ servers, cache_gb, replicas }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Java ke `Design` me `cache_gb` ka naam `cacheGb` hai.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
