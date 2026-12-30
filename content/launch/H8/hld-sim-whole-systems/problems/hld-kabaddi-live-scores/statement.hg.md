**Aisi live kabaddi score service design karo jo match jitane wali raid jhel le: poll ya push, kitni der me, aur kitne edge aur origin servers.** `plan(need)` likho. Wo `{"push": p, "every": e, "keep": k, "edges": n, "origins": m}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

Raid ke waqt `viewers` log dekh rahe hain aur `joiners` aur logon ne abhi app khola hai: `W = viewers + joiners` phones, edge servers me barabar bante hue. Ek edge har second `edge_ops` operations kar sakta hai, ek origin `origin_ops`.

**Poll** (`push` `0` hai). Har phone apne edge se har `e` seconds me poochta hai:

- ek jawab 1 operation hai: saare edges milkar har second `W / e` karte hain;
- edge ek jawab ko `k` seconds rakhta hai, aur kul `answers` alag-alag jawab hain, jinhe har edge khud laata hai; isliye saare origins milkar har second `min(n * answers / k, W / e)` operations karte hain; `k = 0` ho to `W / e`;
- phone par score zyada se zyada `e + k` seconds purana hota hai.

**Push** (`push` `1` hai). Har phone apne edge se connection rakhta hai; `e` aur `k` ka koi matlab nahi, par wo apni range me hone chahiye:

- raid se `burst` updates bante hain, aur edges har update har phone ko bhejte hain, har baar 1 operation. Iske liye wo apni 80% taakat lagate hain, yaani bhejne me `W * burst / (0.8 * n * edge_ops)` seconds lagte hain;
- saare origins milkar har second `n * answers * burst` karte hain.

Ek origin fail ho sakta hai, isliye sirf `m - 1` origins gine jaate hain. Kuch bhi round nahi hota. Design tab tikta hai jab ye chaaron sach hon:

- `edge`: poll: edges `n * edge_ops` ka zyada se zyada 80% karein; push: `W` zyada se zyada `n * edge_conns` ho;
- `origin`: origins `(m - 1) * origin_ops` ka zyada se zyada 80% karein;
- `fresh`: poll: `e + k` zyada se zyada `late_s` ho; push: bhejne me zyada se zyada `late_s` seconds lagein;
- `cost`: `n * edge_price + m * origin_price` zyada se zyada `budget` ho.

Ranges: `every` 1 se 60, `keep` 0 se 60, `edges` 1 se 500, `origins` 2 se 50, poore number. **Jo bhi design tikta hai wo sahi hai.** Tum apne function ke neeche wale `simulate` aur `report` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.edge_ops`. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ push, every, keep, edges, origins }` ya `null` lautao.
- `push` har language me ek number hai, `0` ya `1`.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
