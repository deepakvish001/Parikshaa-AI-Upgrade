**Housing societies ke liye aisi chat service design karo jo peak par ek zone khone ke baad bhi chale.** `plan(need)` likho. Wo `{"zones": z, "kind": i, "servers": s, "stores": n, "copies": c}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

- `z` zones me se har ek me `s` connection servers aur `n` store machines hain.
- Saare servers ek hi kind ke hain: `kinds[i]` yaani `[people, joins, price]`. Aisa ek server `people` logon tak ko connected rakhta hai aur har second `joins` logon ko connect hone deta hai.
- Har message `c` baar rakha jaata hai, har copy alag zone me.

Peak par `online` log connected hain, zones me barabar bante hue, aur **ek zone band ho jaata hai**. Uske baad `z - 1` zones chalte hain:

- Band zone ke log, `online / z`, sab phir se connect karte hain. Bache hue servers milkar har second `S = (z - 1) * s * joins` logon ko andar lete hain.
- Naye messages aate rehte hain, har second `messages`. Har ek `min(c, z - 1)` machines par likha jaata hai.
- Phir se connect hone wala har insaan purane messages bhi padhta hai, jisme `history` reads lagte hain. Yaani stores ko har second `messages * min(c, z - 1) + S * history` requests milti hain, jo bachi hui `(z - 1) * n` machines me barabar bantti hain. Ek machine har second `store_ops` le sakti hai.

Kuch bhi round nahi hota. Design tab tikta hai jab ye paanchon sach hon:

- `room`: bache hue servers saare `online` logon ko connected rakh sakein;
- `back`: `online / z` zyada se zyada `S * back_s` ho;
- `store`: ek store machine `store_ops` ka zyada se zyada 80% le;
- `safe`: `c` zyada se zyada `z` ho, aur har message ki kam se kam `safe` copies bachein, yaani `c - 1` kam se kam `safe` ho;
- `cost`: `z * (zone_price + s * price + n * store_price) + c * copy_price` zyada se zyada `budget` ho, `price` chune hue kind ka.

Ranges: `zones` 2 se 5, `kind` 0 se 2, `servers` 1 se 100, `stores` 1 se 100, `copies` 1 se 5, poore number. **Jo bhi design tikta hai wo sahi hai.** Tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho, jo tumhare function ke neeche hain.

**Java, C++ aur JavaScript me.**

- Java: `need` ek object hai jisme wahi naam hain, jaise `need.store_ops`. `kinds` me teen-teen numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null`. `simulate` aur `report` `Simulator` ke andar hain.
- C++: `need` wahi object hai, aur `kinds` ki har row ek `Kind` hai jisme `people`, `joins`, `price` hain. `Design` ya `nullopt` lautao.
- JavaScript: `need` ek object hai. `{ zones, kind, servers, stores, copies }` ya `null` lautao.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
