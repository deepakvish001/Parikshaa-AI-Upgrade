**Tay karo ki blood bank apne stock ledger ki copies kahan rakhe, aur ek write aur ek read ko kitni copies tak pahunchna zaroori ho.** `plan(need)` likho. Wo `{"a": .., "b": .., "c": .., "d": .., "e": .., "f": .., "write": w, "read": r}` lautata hai: chhe sites me copies ki ginti aur dono quorum. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`copies` saari copies ki kul ginti hai. Write har copy ko bheja jaata hai aur tab poora hota hai jab sabse tez `w` copies jawab de dein. Read sirf `r` copies ko bheja jaata hai, aur saari copies ye kaam barabar baantti hain. Program ko ye pata hai:

- `price` aur `ms`: har site ke liye, wahan ek copy ka daam aur uske jawab ka samay;
- `failures`: ek list; har entry un sites ke naam deti hai jo ek saath band hoti hain, apni saari copies ke saath. Ek samay me ek hi entry hoti hai;
- har second `reads` aur `writes`.

Design tab tikta hai jab ye paanchon sach hon:

- `fresh`: `w + r > copies` aur `2 * w > copies`. Isse read hamesha aakhri write se milta hai, aur do writes hamesha ek doosre se milte hain;
- `live`: saari sites chalti hon tab bhi, aur `failures` ki har entry ke waqt bhi, zinda copies `w` se kam na hon aur `r` se bhi kam na hon;
- `load`: saari sites chalti hon to ek copy ko har second `reads * r / copies + writes` requests milti hain. Ye zyada se zyada `copy_rps` ho;
- `write_ms`: saari sites chalti hon, to saari copies ke `ms` badhte kram me lagao (ek site ki do copies do baar gini jaati hain). `w`-th zyada se zyada `limit_ms` ho;
- `cost`: saari copies ka daam zyada se zyada `budget` ho.

Kuch round nahi hota. `w` agar `copies` se zyada ho to `live` aur `write_ms` fail hain; ek bhi copy na ho to `load` bhi fail hai.

Har site me 0 se 2 copies; `w` aur `r` 1 se 12, sab poore number. **Jo bhi design tikta hai wo sahi hai.** Har design aazmana bahut dheema hai. Tum apne function ke neeche wala simulator call kar sakte ho: `simulate(need, design)` aur `report(need, design)`.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain. `price` aur `ms` me chhe-chhe numbers hain: `a` se `f` tak ki sites ke, isi order me. `failures` ki har entry me sites ke number hain: `a` ke liye `0` se lekar `f` ke liye `5` tak.
- Java aur C++: `Design` lautao, jisme pehle usi order me chhe copies hain, phir `write` aur `read`. Jab koi design na tike to `null` (Java) ya `nullopt` (C++) lautao.
- JavaScript: `need` ek object hai. `{ a, b, c, d, e, f, write, read }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
