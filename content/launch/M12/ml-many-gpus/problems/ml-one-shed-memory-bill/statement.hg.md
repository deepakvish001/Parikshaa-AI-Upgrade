Training run ke liye sheds (machines) kiraye par lene se pehle tumhe bahut se plans ke liye **ek shed ka memory bill** ek saath chahiye. Plan hai `k g z`: model `k` sheds mein kata hai, aise `g` groups hain jo apni apni rows par train karte hain, aur `z` batata hai ki shed doosre groups ke saath kya baantta hai.

**Weights.** Model mein `V` rows aur `d` columns ki ek word table hai. Uski `L` layers mein se har ek mein chaar `d × d` tables, do `d × f` tables aur `d` numbers ki do lines hain. Aakhri layer ke baad `d` numbers ki ek aur line aati hai.

- Layer ki har table `k` barabar hisson mein kati hai, har shed ko ek (`k`, `d` aur `f` ko poora divide karta hai).
- Word table rows se kati hai. Shed mein sabse bade hisse ki jagah chahiye, $\lceil V/k \rceil$ rows.
- `d` numbers wali lines nahi katti: har shed sabko poora rakhta hai.

Ek shed mein in sab numbers ki ginti ko $P$ kaho.

**$P$ mein se har number ko kya chahiye.** Weight 2 bytes leta hai aur uska gradient 2 bytes. Adam do running averages aur weight ki ek exact copy rakhta hai, har ek 4 bytes.

**Baantna `z`.** `z = 0` par shed ye sab rakhta hai. `z = 1` par Adam ki teeno cheezein sirf $\lceil P/g \rceil$ numbers ke liye rakhta hai. `z = 2` par gradients bhi isi tarah bante hain, aur `z = 3` par weights bhi.

**Rows.** `T` words ki ek row ke liye har layer $2 \cdot T \cdot d$ numbers poore rakhti hai aur $T \cdot (3d + f)$ numbers `k` barabar hisson mein kaat kar, 2 bytes har number.

**`shed_bills(L, d, f, V, T, cap, plans)` likho.** `plans` `(m, 3)` shape ka integer array hai. `(m, 3)` shape ka ek integer array aur ek number return karo. Array ki line `i` mein plan `i` ke liye ye hain: koi row aane se pehle lagne wale bytes, har row ke bytes, aur `cap` bytes ka shed **zyada se zyada kitni rows** rakh sakta hai (ek bhi na aaye to 0). Number wo plan hai, 1 se gina hua, jo apne **saare** groups mila kar ek saath sabse zyada rows par train karta hai. Barabari ho to kam sheds `k · g` wala plan, phir pehle aane wala. Agar koi plan ek row bhi nahi rakh sakta, to number 0 hai.
