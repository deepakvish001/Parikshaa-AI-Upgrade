**Ek state ki schools ke liye free e-book library ka pehla design banao: batao kitne app servers, har ek me kitna cache aur kitne file servers kiraye par lene hain.** `plan(need)` likho. Wo `{"servers": s, "cache_gb": g, "file_servers": f}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. Peak par bachche har second `searches` searches karte hain aur `opens` baar kitaab kholte hain. Simulator aise chalta hai:

- **App servers.** Har search aur har open ek request hai. Ek server har second `server_rps` requests le sakta hai.
- **Cache.** **Har** app server ka apna `g` GB ka cache hai, aur sabme wahi popular kitaabein hain. `hits` ek list hai, `[gb, percent]`, sizes badhte kram me. Wo aakhri row dekho jiska `gb` `g` se zyada nahi hai: cache utne hi percent opens khud sambhalta hai. Pehli row `[0, 0]` hai.
- **File servers.** Baaki har open ki kitaab ye bhejte hain. Ek har second `link_mbps` megabits bhej sakta hai.
- **Storage.** `books` kitaabein hain, har ek `book_mb` MB ki. File servers har kitaab ki **do copies** rakhte hain, chahe wo cache me ho ya na ho. Ek ki disk `disk_gb` GB ki hai.

1 GB = 1000 MB, 1 byte = 8 bits, aur kuch bhi round nahi hota.

Design tab tikta hai jab ye chaaron sach hon:

- `servers`: ek app server band ho to bache hue servers saari requests barabar baantte hain, aur har ek par `server_rps` ka zyada se zyada 75% ho;
- `disk`: dono copies saare file servers ki disks par milakar aa jaayein;
- `network`: ek file server band ho to bache hue file servers bhejne ka saara kaam barabar baantte hain, aur har ek `link_mbps` ka zyada se zyada 70% bheje;
- `cost`: `servers * (server_price + g * gb_price) + file_servers * file_price` zyada se zyada `budget` ho.

Kisi kism ka ek hi server ho to uske band hone par koi nahi bachta: `servers` ya `network` fail hota hai.

Ranges: `servers` 1 se 100, `cache_gb` 0 se 256, `file_servers` 1 se 200, poore number. **Jo bhi design tikta hai wo sahi hai.** Tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.server_rps`. `hits` me do-do numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ servers, cache_gb, file_servers }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain, aur `Design` me `cache_gb` aur `file_servers` ke naam `cacheGb` aur `fileServers` hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
