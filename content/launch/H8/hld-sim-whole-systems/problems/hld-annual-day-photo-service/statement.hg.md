**School annual day ke liye photo service design karo: kitne resizers, har photo ke kitne sizes, aur kitne din hot store me aur CDN par.** `plan(need)` likho. Wo `{"resizers": r, "sizes": k, "hot_days": h, "cdn_days": c}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

**Queue.** `uploads` me har ghante ki photos hain. Ghante dar ghante: us ghante ki photos queue me judti hain, har photo `k` copies ka kaam ban kar; phir saare resizers milkar `r * copies_hour` tak copies banate hain. Baaki agle ghante ka intezaar karti hain.

**Sizes.** `table[k - 1]` yaani `[store_kb, view_kb]`: `k` sizes hon to ek photo store me `store_kb` leti hai aur ek view `view_kb` bhejta hai. Zyada sizes hon to zyada phones ko apne naap ki photo milti hai, isliye har view me kam KB jaate hain.

**Views.** `views[d]` din `d` ke views hain, **hazaar** me; din 0 se gine jaate hain aur kul `D` hain. Jin dinon `d < c` hai, CDN `cdn_percent` % views ka jawab deta hai. Baaki saare views store ke paas jaate hain: `d < h` wale dinon hot store ke paas, baad ke dinon cold store ke paas.

**Daam**, paise me, inka jod hai:

- `r * resizer_price`;
- saari photos ke GB × (`h * hot_price + (D - h) * cold_price`), kyunki har photo poore `D` din rakhi jaati hai;
- CDN ke bheje GB × `cdn_price`;
- cold store ke bheje GB × `fetch_price`.

1 GB yaani 1,000,000 KB. Kuch bhi round nahi hota. `h` ya `c` agar `D` se zyada ho to use `D` gina jaata hai.

Design tab tikta hai jab ye chaaron sach hon:

- `queue`: kisi bhi ghante ke baad `wait_hours * r * copies_hour` se zyada copies intezaar me na hon;
- `origin`: har din store, hot ho ya cold, zyada se zyada `origin_gb` GB bheje;
- `fast`: saare din milakar kam se kam `fast_percent` % views ka jawab CDN ya hot store de (ek bhi view na ho to ye poori hai);
- `cost`: daam zyada se zyada `budget` ho.

Ranges: `resizers` 1 se 300, `sizes` 1 se 4, `hot_days` aur `cdn_days` 0 se 14, poore number. **Jo bhi design tikta hai wo sahi hai.** Tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho, jo tumhare function ke neeche hain.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.copies_hour`. `uploads` aur `views` me numbers hain, aur `table` me do-do numbers ki rows. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ resizers, sizes, hot_days, cdn_days }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain, aur `Design` me `hot_days` ka naam `hotDays` hai aur `cdn_days` ka `cdnDays`.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
