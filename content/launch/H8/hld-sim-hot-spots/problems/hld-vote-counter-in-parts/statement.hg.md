**TV talent show ka vote counter design karo: batao use kitne parts me baantna hai, kitne readers parts ka jod nikaalein, app server votes ko kitni der roke, aur total har kitni der me dobara nikaala jaaye.** `plan(need)` likho. Wo `{"parts": p, "readers": r, "hold_ms": h, "refresh_ms": f}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

Aakhri minute ke saare votes ek hi singer ko jaate hain: har second `votes`, jo `servers` app servers me barabar bantte hain. Simulator exact fractions ke saath aise chalta hai:

- **Writes.** `h` = 0 ho to har vote ek write hai. Warna har server apne votes memory me jodta hai aur har `h` ms me ek jod likhta hai, chahe koi vote na aaya ho. Yaani kul `servers * 1000 / h` writes har second. `p` parts writes ko barabar baantte hain. Ek write apne part ko `write_ms` tak busy rakhta hai.
- **Reads.** Har `f` ms me ek round har part ko ek baar padhta hai. Isse har part ek round me `read_ms` busy rehta hai, yaani har second `1000 / f * read_ms` ms. Rounds ek doosre ke upar chal sakte hain.
- **Round time.** Parts `r` readers me bantte hain, jo saath-saath kaam karte hain. Har reader apne parts ek ke baad ek padhta hai, isliye round `ceil(p / r) * read_ms` leta hai.
- **Age.** Screen ka total zyada se zyada `h + f +` round time ms purana ho sakta hai.

Design tab tikta hai jab ye chaaron sach hon:

- `busy`: writes aur reads milkar ek part ko har second me zyada se zyada 700 ms busy rakhein;
- `age`: age zyada se zyada `max_age_ms` ho;
- `loss`: crash hone wala server apne roke hue votes kho deta hai, `votes * h / (1000 * servers)`; ye zyada se zyada `max_loss` ho;
- `cost`: `p * part_price + r * reader_price` zyada se zyada `budget` ho.

Ranges: `parts` 1 se 100, `readers` 1 se 20, `hold_ms` 0 se 5000, `refresh_ms` 100 se 10000. `hold_ms` aur `refresh_ms` 100 ke multiple hain. **Jo bhi design tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.write_ms`. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ parts, readers, hold_ms, refresh_ms }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Java ke `Design` me `hold_ms` aur `refresh_ms` ke naam `holdMs` aur `refreshMs` hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
