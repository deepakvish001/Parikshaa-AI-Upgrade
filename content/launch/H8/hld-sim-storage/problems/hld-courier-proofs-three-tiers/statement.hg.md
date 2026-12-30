**Ek courier company ke liye tay karo ki uski delivery photos kitne din hot storage me rahein aur uske baad kitne din warm storage me.** `plan(need)` likho. Wo `{"hot_days": h, "warm_days": w}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao. Uske baad photos delete hone tak cold storage me rehti hain.

`need` ek dict hai. Har din `gb_day` GB nayi photos aati hain. Ek hi din ki photos ki **age** ek hoti hai: pehle din `0`, phir `1`, aur aage. Aakhri age `keep_days - 1` hai; uske baad wo delete ho jaati hain. Simulator ek aam din dekhta hai, jab har age ki photos hain:

- **Tier.** Age `a` hot me hai jab `a < h`, warm me jab `h <= a < h + w`, warna cold me. `keep_days` aur usse aage ki ages hoti hi nahi, `h` aur `w` kuch bhi hon.
- **Reads.** `reads` me rows `[age, count]` hain, ages `0` se badhti hui. Age `a` ke liye wo aakhri row lo jiski `age` zyada se zyada `a` ho: us age ki saari photos milakar din me `count` baar padhi jaati hain.
- **Teen ki lists.** `read_ms`, `price` aur `fee` me teen number hain: hot, warm, cold ke.
- **Mahine ka storage.** `price` 1 GB ka mahine ka daam hai, paise me. Ek tier `gb_day * days * price` leta hai, jahan `days` uski ages ki ginti hai. **Warm ka sabse chhota bill:** jab koi age warm me ho, uske `days` kam se kam `warm_min` gine jaate hain.
- **Mahine ke reads.** Har read apne tier ki `fee` paise leta hai. Mahine me aise 30 din hain.

Design tab tikta hai jab ye chaaron sach hon:

- `room`: hot me zyada se zyada `hot_room` GB ho; hot ki har age `gb_day` GB leti hai;
- `hot_reads`: saare reads ka kam se kam `hot_percent` percent hot se jawab paaye;
- `read_time`: saare reads par `read_ms` ka ausat zyada se zyada `limit_ms` ho;
- `cost`: mahine ka storage aur reads milakar zyada se zyada `budget` paise ho.

Ranges: `hot_days` aur `warm_days` 0 se 180, poore number. Kuch round nahi hota. **Jo bhi design tikta hai wo sahi hai.** Simulator tumhare function ke neeche hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.gb_day`. `reads` me do-do numbers ki rows hain; `read_ms`, `price` aur `fee` teen-teen numbers ke array hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ hot_days, warm_days }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Java ke `Design` me `hot_days` aur `warm_days` ke naam `hotDays` aur `warmDays` hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
