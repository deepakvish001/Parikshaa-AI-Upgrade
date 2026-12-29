Version 1 ya version 2 ke wagon record ko ek hi roop mein badlo.

Ek container depot aane wale wagon yard ki ek screen par dikhata hai. Ek saal tak railway ke aadhe zone version 1 bhejenge aur baaki version 2. Screen ki programmer ko ek hi roop chahiye.

**`to_ours(record)` likho.**

**Kaunsa version?** `version` ek text hai, jaise `"2"`, `"2.1"` ya `"1.4"`. Sirf point se pehle wala number matter karta hai; uske baad wala bas naye fields jodta hai, jinhe tum chhod sakte ho. Jis record mein `version` nahi, wo version 1 hai.

| Hamara | Version 1 | Version 2 |
|---|---|---|
| `wagon` | `wagon` | `wagon` ke andar `no` |
| `status` | `state`: `A`, `M` ya `H` | `status`: `ARRIVED`, `MOVING` ya `HELD` |
| `km_left` | `km_left`, poore km | `left_m`, metre |
| `eta` | `eta`, `HH:MM` jaisa text | `eta_min`, aadhi raat se minutes |
| `sealed` | `seal`: `OK` ya `CUT` | `seals`, `{"no": ..., "intact": true or false}` ki list |

**Hamare roop ka dict return karo**, ya `None` agar version 1 ya 2 nahi hai:

- `status` hamesha poora word hai;
- `km_left` poore km mein hai, aur jo km shuru ho gaya wo poora gina jaata hai: 42001 metre 43 km hain;
- `eta` aadhi raat se minutes mein hai: `"14:05"` 845 hai;
- `sealed` `true` hai jab saari seal intact hon, `false` jab kam se kam ek na ho.

Distance, pahunchne ka time aur seal dono version mein `null` ya missing ho sakte hain. Tab hamara `None` hai. Seal ki khaali list par bhi `sealed` `None` hai: kisi ne dekha nahi.
