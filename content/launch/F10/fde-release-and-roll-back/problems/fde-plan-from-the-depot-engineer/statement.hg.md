Metro ke ticket ek hi table mein rehte hain jisme saare stations likhte hain. Depot engineer Farida uske columns badalna chahti hai: `zone` ko `fare_zone` banna hai. Naya software kai dinon mein stations tak pahunchta hai, isliye purana aur naya version aksar **saath saath** chalte hain. Wo apna plan bhejti hai, har raat ek step, aur poochhti hai: "Kya in saare dinon mein stations ticket bechte rahenge?"

**`first_bad_night(columns, versions, running, plan)` likho.**

- `columns`: aaj table ka har column, `true` ke saath agar wo **required** hai (uske bina row mana ho jaati hai).
- `versions`: har software version ke wo columns jo wo `reads` aur `writes`. `running`: jo versions aaj chal rahe hain.
- `plan`: steps kram se, pehla step night 1 hai.

Steps:

- `{"do": "add", "column": c}`: naya column, required nahi. Purani rows mein uske andar kuch nahi: usme **gaps** hain.
- `{"do": "fill", "column": c, "from": d}`: `d` ko `c` ke gaps mein copy karta hai. Agar `d` mein gaps nahi, to `c` mein bhi ab nahi. Agar `d` mein gaps hain, to `c` ke liye kuch nahi badalta.
- `{"do": "require", "column": c}` aur `{"do": "free", "column": c}`: use required banao, ya required se hatao.
- `{"do": "drop", "column": c}`: column hata deta hai.
- `{"do": "start", "version": v}`: `v` bhi chalta hai, baakiyon ke saath. `{"do": "stop", "version": v}`: `v` ab nahi chalta.

Do raaton ke beech har chalta version ticket bechta hai. Isliye har step ke baad, agar koi chalta version aise column mein nahi likhta jo required **nahi** hai, to us column mein (phir se) gaps hain.

Raat **kharaab** hai agar uske step ke baad inme se kuch sach ho. Isi kram mein dekho:

1. `"gone"`: koi chalta version aisa column padhta ya likhta hai jo hai hi nahi;
2. `"refused"`: kisi required column mein gaps hain, ya koi chalta version usme nahi likhta;
3. `"gaps"`: koi chalta version aisa column padhta hai jisme gaps hain.

Pehli kharaab raat ke liye `{"night": k, "why": reason, "column": c}` return karo, ya `None` agar koi nahi. Agar reason kai columns par lage, to alphabetical kram mein pehla batao.
