Ek container depot aane wale wagon yard ki ek screen par dikhata hai. Railway ke aadhe zone version 1 ke record bhejte hain, baaki abhi se version 2 bhejte hain, aur ek saal tak aisa hi chalega. Screen banane wali programmer ko version ke baare mein kuch nahi jaanna: use ek hi roop chahiye.

**`to_ours(record)` likho.** Ise ek record milta hai aur ye dict lautata hai jisme `wagon`, `status`, `km_left`, `eta` aur `sealed` hain, ya phir `None`.

**Kaunsa version?** `version` ek text hai, jaise `"2"`, `"2.1"` ya `"1.4"`. Sirf point se pehle wala number matter karta hai: uske baad wala number bas naye fields jodta hai, jinhe tum chhod sakte ho. Jis record mein `version` nahi, wo version 1 hai. Number 1 ya 2 na ho to `None` return karo: fields ka matlab andaaze se mat nikalo.

| Hamara | Version 1 | Version 2 |
|---|---|---|
| `wagon` | `wagon` | `wagon` ke andar `no` |
| `status` | `state`: `A`, `M` ya `H` | `status`: `ARRIVED`, `MOVING` ya `HELD` |
| `km_left` | `km_left`, poore km | `left_m`, metre |
| `eta` | `eta`, `HH:MM` jaisa text | `eta_min`, aadhi raat se minutes |
| `sealed` | `seal`: `OK` ya `CUT` | `seals`, `{"no": ..., "intact": true or false}` ki list |

Hamare roop mein:

- `status` hamesha poora word hai;
- `km_left` poore km mein hai, aur jo km shuru ho gaya wo poora gina jaata hai: 42001 metre 43 km hain;
- `eta` aadhi raat se minutes mein hai: `"14:05"` 845 hai;
- `sealed` `true` hai jab saari seal intact hon, `false` jab kam se kam ek na ho.

Dono version mein distance, pahunchne ka time aur seal `null` ya missing ho sakte hain, jab zone ko pata na ho. Tab hamara `None` hai. Seal ki khaali list ka bhi yahi matlab hai ki kisi ne dekha nahi: `sealed` `None` hai, `true` nahi.
