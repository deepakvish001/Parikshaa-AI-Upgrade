Ek orchard ke drip network me `n` junctions hain jo `n - 1` barabar length wali pipes se jude hain, isliye kisi bhi do junctions ke beech theek ek raasta hai. Do junctions ki **distance** us raaste ki pipes ki ginti hai.

Kuch junctions ki emitter line **khuli** hai. Shuru me sab band hain. Tumhe `q` events sambhaalne hain:

- `1 v`: junction `v` ko palto: band ho to kholo, khula ho to band karo.
- `2 u`: junction `u` par tank khada hai. `d` door wali ek khuli line bharne ka kharcha `d²` hai (lambi pipe me pressure bahut tezi se girta hai). **Saari khuli lines ka total kharcha batao.**

Function `filling_costs(n, u, v, type, x)` (C++, Java aur JavaScript me: `fillingCosts`) likho. Pipe `i` junctions `u[i]` aur `v[i]` ko jodti hai, aur event `j` hai `type[j] x[j]`. Type 2 events ke jawab order me lautao. C me unhe `out` me likho aur unki ginti lautao.
