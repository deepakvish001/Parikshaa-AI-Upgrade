**Board exam ki result site ka cache design karo: batao kitne cache nodes kiraye par lene hain, sabse garam pages me se kitno ki copies hongi, aur har ek ki kitni.** `plan(need)` likho. Wo `{"nodes": n, "hot": h, "copies": c}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need["pages"]` ek list hai, `[id, rps, mb]`, sabse garam pehle: page ka number, peak par har second uske kitne reads aate hain, aur uska size. Simulator aise chalta hai:

- **Copies.** List ke pehle `h` pages ki `c` copies hoti hain, har ek ki. Baaki har page ki 1 copy hoti hai. `h` = 0 ho to `c` se kuch nahi badalta.
- **Placement.** Nodes ke number 0 se shuru hote hain. Page ki pehli copy node `id % n` par hoti hai, aur har agli copy agle number par. Node `n - 1` ke baad node 0 aata hai.
- **Load.** Page ke reads uski copies me barabar bantte hain, upar round karke: har copy har second `ceil(rps / copies)` reads leti hai. Node ka load us par rakhi copies ka jod hai.
- **Memory.** Har copy apne node par page ka poora `mb` leti hai.
- **Correction.** Marks badalne par page ki copies ek ke baad ek likhi jaati hain, har ek me `write_ms`.

Design tab tikta hai jab ye chaaron sach hon:

- `load`: koi node `node_rps` ke 75% se zyada na le;
- `memory`: koi node `node_mb` se zyada na rakhe;
- `fresh`: sabse zyada copies wala page zyada se zyada `fresh_ms` me sahi ho jaaye, yaani `copies * write_ms <= fresh_ms` (`h` = 0 ho to 1 copy);
- `cost`: `n * node_price + h * (c - 1) * copy_price` zyada se zyada `budget` ho.

Ranges, poore number me: `nodes` 1 se 24, `hot` 0 se pages ki ginti tak, `copies` 1 se 12 aur kabhi `nodes` se zyada nahi, `h` = 0 par bhi. **Jo bhi design tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.node_rps`. `need.pages` `Page` ki list hai: Java me `page.id()`, `page.rps()`, `page.mb()`, C++ me `page.id`, `page.rps`, `page.mb`.
- Java aur C++: `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai, aur har page `[id, rps, mb]` hai. `{ nodes, hot, copies }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
