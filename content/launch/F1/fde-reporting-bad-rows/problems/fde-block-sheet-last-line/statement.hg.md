**`check_totals(lines)` likho**: block ki school sheet mein har wo type kiya number dhoondho jiska jod nahi baithta.

Block office ne sheet haath se type ki. "Tumhara import galat hai," wo kehte hain, "hamara total 1,604 hai aur tumhara 1,595." Unhe dikhao ki kaunsi line galat hai.

Har line ek dict hai jismein `row` (sheet ki row), `kind`, `boys`, `girls` aur `total` hain. Khaali cell `None` hai.

| `kind` | Kya hai |
|---|---|
| `school` | ek school |
| `cluster` | pichhli `cluster` line ke baad ke, ya upar se ab tak ke, schools ka jod. Ismein `schools` bhi hai: ye kitne schools hain |
| `block` | aakhri line, theek ek baar: **saare** schools ka jod, ismein bhi `schools` hai |

Aakhri `cluster` line aur `block` line ke beech ke schools ka koi cluster nahi, par wo block mein gine jaate hain.

Sahi kya hai:

1. `school` line par `total` `boys + girls` hai.
2. `cluster` ya `block` line par `boys`, `girls` aur `total` mein se har ek uski **school** lines ke usi column ka jod hai, jaisa wahan type hai, chahe kisi school ka apna `total` galat ho. Isliye ek galti ek hi baar batayi jaati hai.
3. In jodon mein school ka khaali `boys` ya `girls` 0 hai, aur khaali `total` `boys + girls` hai.
4. Khaali cell ko kabhi galat nahi batate.

**Dicts `{"row", "column", "typed", "right"}` ki list return karo**, har galat cell ka ek: line by line, aur line ke andar `schools`, `boys`, `girls`, `total` ke kram mein.
