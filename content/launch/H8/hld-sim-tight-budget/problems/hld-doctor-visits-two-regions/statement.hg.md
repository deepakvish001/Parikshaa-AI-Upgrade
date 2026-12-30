**Ek site jahan patients doctors ke saath video visits book karte hain, teen groups ke logon ke liye hai: tay karo ki kaunse regions, kitne servers, CDN lena hai ya nahi, aur kaunsa group kis region me jaayega, taaki har group ko budget me samay par jawab mile.** `plan(need)` likho. Wo ek design lautata hai. Agar ek bhi design aisa na ho jo paanchon zarooratein poori kare, to `None` lautao.

Region `0` north hai aur `1` south. Design me saat poore number hain:

- `home` (0 ya 1): main database ka region;
- `cdn` (0 ya 1): CDN kiraye par lena ho to 1;
- `north`, `south` (0 se 100): har region me servers;
- `group_1`, `group_2`, `group_3` (0 ya 1): ye poora group kis region me bheja jaata hai.

`need["groups"]` me har group ka ek dict hai: peak par har second `visits`, `limit_ms`, aur ek round trip ka samay ms me, regions tak (`north`, `south`) aur CDN tak (`edge`). **Design me `north` aur `south` servers ki ginti hain; group me wo round trip ka samay hain.**

**Load.** Har visit apne group ke region ko `calls` requests bhejti hai. CDN na ho to `files` requests bhi usi region par jaati hain. Region ka `busy` = uski ek second ki requests ÷ (uske servers × `server_rps`). Jis region me koi request nahi uska `busy` 0 hai, 0 servers ho tab bhi. Jis region me requests hain aur 0 servers, wo overloaded hai.

**Ek visit ka samay** in sab ka jod hai:

- `file_trips` round trips: CDN ho to CDN tak, warna group ke region tak;
- `call_trips` round trips group ke region tak;
- `work_ms / (1 - busy)`, group ke region ke `busy` ke saath. `busy` 1 ya zyada ho to group serve nahi hota aur uski zaroorat fail hai;
- jab group ka region `home` nahi hai: `home_trips * between_ms`, kyunki booking main database me likhi jaati hai.

Kuch bhi round nahi hota. **Zarooratein:**

- `group_1`, `group_2`, `group_3`: group ka samay zyada se zyada uska `limit_ms` ho;
- `busy`: har region ka `busy` zyada se zyada 70% ho;
- `cost`: zyada se zyada `budget`. Ye har server ka `server_price`, har us region ka `region_price` jisme servers hain ya jo `home` hai, aur CDN ho to `cdn_price` ka jod hai.

**Jo bhi design tikta hai wo sahi hai.** Tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.server_rps`. `need.groups` ka har ek `Group` hai. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- Java aur C++: `Design` ke `sent` me `group_1`, `group_2` aur `group_3` isi order me hain.
- JavaScript: `need` ek object hai. `{ home, cdn, north, south, group_1, group_2, group_3 }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
