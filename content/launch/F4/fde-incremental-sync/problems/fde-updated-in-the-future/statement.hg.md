**`take_from_store(store, marks, our_now)` likho**: ek aise store ke naye changes lao jiski ghadi galat hai, aur unhe hamari ghadi ke times ke saath return karo.

Chain ke har cold storage ka apna computer hai, aur unki ghadiyaan koi nahi milata. Portal par kuch lots future mein update hue dikhte hain. Isse buri baat: jis store ki ghadi peeche hai uske kuch lots kho jaate hain, kyunki sync us se **hamari** ghadi ke time ke baad ke changes maangti hai.

Saare times `"2026-12-29 14:05:30"` jaise texts hain.

- `store.name` uska naam hai.
- `store.changed_from(mark)` store ka jawab lautata hai. `mark` store ki ghadi ka time hai; `None` sab kuch maangta hai. Jawab mein hain
  - `rows`: `mark` par ya uske baad ke saare changes, har ek mein `lot`, `bags` aur `changed_at`;
  - `served_at`: jawab dete waqt store ki ghadi ka time. `changed_at` bhi **store ki apni ghadi** ka hai.
- `our_now` wo hai jo usi pal hamari ghadi par tha. Hamari ghadi sahi hai.
- `marks` store ke naam se agli baar ke mark ki dict hai. Jo store kabhi nahi dekha gaya wo isme nahi hai. Isi ko badlo.

Store se ek baar maango, uske apne mark ke saath. Phir uska mark `served_at` ban jaata hai, tab bhi jab koi row na aaye.

**Rows return karo**, jawab ke kram mein, har ek ek dict jisme ho

- `lot` aur `bags`, bina badle;
- `changed_at`, change ka pal **hamari ghadi par**. Store ki ghadi change ke waqt utni hi galat thi jitni jawab ke waqt;
- `age_min`, change se jawab tak ke poore minutes, neeche ki taraf round.

Ghadi peeche ya aage ho sakti hai, kuch second ya kai din, aur agli baar ka fark alag ho sakta hai. Jo row theek mark par thi wo doosri baar aa sakti hai; use phir bhej do.

Starter mein do helpers hain: `to_seconds(text)` aur `to_text(seconds)`.
