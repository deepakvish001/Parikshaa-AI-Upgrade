Ek block office apne saare schools ki ek sheet bhejta hai. Schools ke har group ke neeche, jise cluster kehte hain, us cluster ke jod ki ek line hoti hai, aur aakhri line poore block ki hai. Officer ke staff ne har number haath se type kiya hai. "Tumhara import galat hai," wo kehte hain, "hamara total 1,604 hai aur tumhara 1,595." Behas se pehle pata karo ki **unki sheet ki kaunsi line ka jod sahi nahi baithta**.

**`check_totals(lines)` likho.** Har line ek dict hai jismein `row` (sheet ki row), `kind`, aur columns `boys`, `girls` aur `total` hain. Number `None` ho sakta hai, yaani cell khaali hai.

| `kind` | Kya hai |
|---|---|
| `school` | ek school |
| `cluster` | pichhli `cluster` line ke baad ke, ya upar se ab tak ke, schools ka jod. Ismein ek aur column hai, `schools`: ye kitne schools hain |
| `block` | aakhri line, theek ek baar: sheet ke **saare** schools ka jod, ismein bhi column `schools` hai |

Aakhri `cluster` line aur `block` line ke beech bhi school ho sakta hai. Uska koi cluster nahi, par wo block mein aata hai.

Sahi kya hai:

- `school` line par `total` ko `boys + girls` hona chahiye.
- `cluster` ya `block` line par `boys`, `girls` aur `total` mein se har ek uski **school** lines ke usi column ka jod hona chahiye, jaisa wahan type hai, chahe kisi school ka apna `total` na baithta ho. Is tarah type ki ek galti ek hi baar batayi jaati hai, jahan wo hui.
- In saare jodon mein school ka khaali `boys` ya `girls` 0 hai, aur uska khaali `total` `boys + girls` hai.
- Khaali cell ko kabhi galat nahi batate.

Dicts `{"row", "column", "typed", "right"}` ki list return karo, galat number wale har cell ka ek: line by line, aur line ke andar `schools`, `boys`, `girls`, `total` ke kram mein.
