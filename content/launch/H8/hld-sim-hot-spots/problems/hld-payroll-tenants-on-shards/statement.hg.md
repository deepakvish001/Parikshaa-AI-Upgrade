**Payroll service ki firms ko database shards par rakho: batao kis kind ke shards kiraye par lene hain, aur har ek par kaunsi firms jaayengi.** `plan(need)` likho. Wo `{"kind": k, "shards": [[0, 2], [0, 1, 3]]}` lautata hai, har shard ke liye firm numbers ki ek list. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need["firms"]` sizes ki list hai, 100 payslips ke blocks me. Firm 0 badi firm hai; uska size kuch bhi ho sakta hai. **Baaki har firm me 1, 2, 4, 8 ya 16 blocks hain.** `need["kinds"]` ek list hai, `[blocks, minutes, price]`: is kind ka shard kitne blocks rakh sakta hai, ek block par kitne minutes lagata hai, aur uska daam. Kiraye ke saare shards ek hi kind `k` ke hote hain, ginti 0 se. Simulator aise chalta hai:

- **Pieces.** Firm 0 kam se kam 1 shard par hoti hai, zyada par bhi ho sakti hai. `p` shards par wo `p` pieces me baanti jaati hai, har piece `ceil(size / p)` blocks ka. Baaki har firm theek ek shard par hoti hai, poori.
- **Pay night.** Saare shards minute 0 par shuru karte hain. Har shard apne blocks par ek ke baad ek kaam karta hai, sabse pehle badi firm ka piece.
- **Merge.** `p` 2 ya zyada ho to uske baad badi firm ke pieces kahin aur jode jaate hain, `p * merge_min` minutes me. `p` = 1 ho to merge nahi hota.
- **Growth.** Ek saal me `ceil(size / p)` blocks ka har piece uska `grow_giant` percent ho jaata hai, aur baaki har firm `grow_small` percent. Ise round nahi karte.

Design tab tikta hai jab ye chaaron sach hon:

- `night`: har shard apne saare blocks zyada se zyada `window_min` minutes me poore kare;
- `giant`: badi firm ka piece aur merge zyada se zyada `giant_by` minutes lein: `ceil(size / p) * minutes + merge`;
- `room`: har shard par ek saal baad ke blocks kind ke `blocks` se zyada na hon;
- `cost`: shards ki ginti, khaali wale bhi, guna `price` zyada se zyada `budget` ho.

Shards 1 se 60 hote hain. Kram maayne nahi rakhta. Ek list me koi firm dobara nahi ho sakti. **Jo bhi design tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain. `need.firms` me numbers hain, aur `need.kinds` `Kind` ki list hai: Java me `kind.blocks()`, `kind.minutes()`, `kind.price()`, C++ me wahi naam bina `()` ke.
- Java aur C++: `Design` lautao, jisme `kind` aur `shards` hain, yaani firm numbers ki ek `List<List<Integer>>` (`vector<vector<int>>`). Jab koi design na tike to `null` (Java) ya `nullopt` (C++) lautao.
- JavaScript: `need` ek object hai, aur har kind `[blocks, minutes, price]` hai. `{ kind, shards }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
