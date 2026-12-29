Table ke columns badalne ka plan check karo, aur wo pehli raat dhoondho jiske baad ticket bikna toot jaayega.

Metro ke saare stations ek hi table mein likhte hain, aur engineer `zone` ko `fare_zone` banana chahti hai. Software ke purane aur naye version aksar kai din **saath saath** chalte hain.

**`first_bad_night(columns, versions, running, plan)` likho.**

- `columns`: aaj ka har column, `true` ke saath agar wo **required** hai (uske bina row mana ho jaati hai).
- `versions`: har software version ke wo columns jo wo `reads` aur `writes`. `running`: jo versions aaj chal rahe hain.
- `plan`: steps kram se, har raat ek, pehla night 1 hai.

Steps:

- `{"do": "add", "column": c}`: naya column, required nahi. Purani rows mein uske andar kuch nahi: usme **gaps** hain.
- `{"do": "fill", "column": c, "from": d}`: `d` ko `c` ke gaps mein copy karta hai. Agar `d` mein gaps nahi, to `c` mein bhi ab nahi. Agar `d` mein gaps hain, to `c` ke liye kuch nahi badalta.
- `{"do": "require", "column": c}` aur `{"do": "free", "column": c}`: use required banao, ya required se hatao.
- `{"do": "drop", "column": c}`: use hata deta hai.
- `{"do": "start", "version": v}`: `v` bhi chalta hai, baakiyon ke saath. `{"do": "stop", "version": v}`: `v` ab nahi chalta.

Har step ke baad har chalta version ticket bechta hai. Agar unme se koi aise column mein nahi likhta jo required **nahi** hai, to us column mein (phir se) gaps hain.

Phir raat **kharaab** hai, inme se jo pehla sach ho uski wajah se:

1. `"gone"`: koi chalta version aisa column padhta ya likhta hai jo hai hi nahi.
2. `"refused"`: kisi required column mein gaps hain, ya koi chalta version usme nahi likhta.
3. `"gaps"`: koi chalta version aisa column padhta hai jisme gaps hain.

**Pehli kharaab raat ke liye `{"night": k, "why": reason, "column": c}` return karo, ya `None`.** Agar reason kai columns par lage, to alphabetical kram mein pehla batao.
