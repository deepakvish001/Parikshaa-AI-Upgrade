Chain ke cold storages pahaadon mein bhi hain aur maidaan mein bhi. Har ek ka apna computer hai, aur saalon se kisi ne unki ghadiyaan nahi milayi. Mandi portal par vyapari padhta hai "updated −7 minutes ago". Isse buri baat: Shimla ke store ki ghadi peeche hai, aur uske kuch lots kabhi aate hi nahi, kyunki sync **hamari** ghadi ka time yaad rakhti hai aur phir Shimla se uske baad ke changes maangti hai.

**`take_from_store(store, marks, our_now)` likho.** Ek call mein ek store dekha jaata hai. Saare times `"2026-12-29 14:05:30"` jaise texts hain.

- `store.name` uska naam hai.
- `store.changed_from(mark)` store ka jawab lautata hai. `mark` store ki ghadi ka time hai; `None` sab kuch maangta hai. Jawab mein `rows` hain, yaani `mark` par ya uske baad ke saare changes, har ek mein `lot`, `bags` aur `changed_at`; aur jawab mein `served_at` hai. Dono times **store ki apni ghadi** ke hain: `served_at` wo hai jo jawab dete waqt us par tha.
- `our_now` wo hai jo usi pal hamari ghadi par tha. Hamari ghadi sahi hai.
- `marks` store ke naam se agli baar ke mark ki dict hai. Jo store kabhi nahi dekha gaya wo isme nahi hai. Isi ko badlo.

Store se ek baar maango, uske apne mark ke saath. Phir uska mark `served_at` ban jaata hai, tab bhi jab koi row na aaye. Portal ke liye rows return karo, jawab ke kram mein, har ek ek dict jisme ho

- `lot` aur `bags`, bina badle;
- `changed_at`, change ka pal **hamari ghadi par**. Store ki ghadi change ke waqt utni hi galat thi jitni jawab ke waqt hai;
- `age_min`, change se jawab tak ke poore minutes, neeche ki taraf round.

Ghadi peeche ya aage ho sakti hai, kuch second ya kai din, aur agli baar ka fark alag ho sakta hai. Jo row theek mark par thi wo doosri baar aa sakti hai; use phir bhej do, portal ko fark nahi padta.

Starter mein do helpers hain: `to_seconds(text)` aur `to_text(seconds)`.
