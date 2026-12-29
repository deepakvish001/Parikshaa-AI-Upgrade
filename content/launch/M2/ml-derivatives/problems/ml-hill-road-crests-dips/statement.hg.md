Har `d` metres par li gayi height readings se crests, dips aur bends gino, aur sabse tez second slope dhundo.

Heights `h` poore centimetres me hain. **Step ki slope** padosi readings ka badlav divided by `d` hai. Andar ki reading ki **second slope** uske baad wale step ki slope minus pehle wale ki, divided by `d` (cup shape me positive, dome me negative).

Gino:

- **crests**: sadak upar jaati hai, kuch steps level reh sakti hai, phir neeche;
- **dips**: neeche jaati hai, level reh sakti hai, phir upar;
- **bends**: second slope sign badalti hai. Jahan wo theek 0 hai un readings ko chhodo, to do alag signs ke beech ka zero phir bhi ek hi bend.

Pehli aur aakhri reading kabhi crest ya dip nahi.

**`road_shape(h, d)` likho.** `h` shape `(n,)` ka `int64` array hai, kam se kam 3 readings; `d` float hai, 0.5, 1, 2, 4 aur 8 me se ek.

**Paanch values return karo:** crests, dips, bends, sabse bade size wali second slope ki jagah, aur wo second slope sign ke saath. Jagah `h` par 0 se ginte hain, to pehli andar ki reading jagah 1 hai. Size me exact barabari (rounding se pehle) ho to pehli lo. `h` ko mat badalna.
