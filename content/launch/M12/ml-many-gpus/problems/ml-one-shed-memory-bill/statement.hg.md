Kai training plans ke liye ek machine (**shed**) ki memory nikaalo, phir sabse zyada rows train karne wala plan chuno.

Plan `k g z` hai: model `k` sheds me kata hai, aise `g` groups hain jo apni apni rows par train karte hain, aur `z` batata hai ki shed doosre groups ke saath kya share karta hai.

**Weights.** Model me `V` rows aur `d` columns ki word table hai. Har `L` layer me chaar `d × d` tables, do `d × f` tables aur `d` numbers ki do lines hain. Aakhri layer ke baad `d` numbers ki ek aur line.

- Layer ki har table `k` barabar hisson me kat ti hai, har shed ka ek (`k`, `d` aur `f` ko bhaag karta hai).
- Word table rows se kat ti hai. Shed me sabse bade hisse, $\lceil V/k \rceil$ rows, ki jagah chahiye.
- `d` numbers ki lines nahi kat tin: har shed saari rakhta hai.

Ek shed me in saare numbers ki ginti $P$ kaho.

**$P$ me har number ko kya chahiye.** Weight 2 bytes aur gradient 2 bytes. Adam do running averages aur weight ki ek exact copy rakhta hai, har ek 4 bytes.

**Sharing `z`.** `z = 0` me shed sab rakhta hai. `z = 1` me Adam ki teeno cheezein sirf $\lceil P/g \rceil$ numbers ki. `z = 2` me gradients bhi isi tarah share, aur `z = 3` me weights bhi.

**Rows.** `T` words ki ek row ke liye har layer $2 \cdot T \cdot d$ numbers poore aur $T \cdot (3d + f)$ numbers `k` barabar hisson me kate rakhti hai, har number 2 bytes.

**`shed_bills(L, d, f, V, T, cap, plans)` likho.** `plans` `(m, 3)` shape ka integer array hai. `(m, 3)` shape ka integer array aur ek number return karo. Array ki line `i` me plan `i` ke liye: kisi row se pehle chahiye bytes, har row ke bytes, aur `cap` bytes wale shed me **zyada se zyada rows** (ek bhi fit na ho to 0). Number wo plan hai (1 se gina) jo apne **saare** groups milakar ek baar me sabse zyada rows train kare. Tie par kam sheds `k · g` wala, phir pehle wala plan. Koi plan ek row na rakh sake to number 0.
