Ek office apni files ek shared drive par rakhta hai. Har file ka ek `size` aur theek ek label hai. Label folder path ki tarah nested hota hai: 1 se 3 parts jo `/` se jude hain, jaise `photos/trip/goa`.

- File ka poora size uske label ke **har prefix** me gina jaata hai. Prefix shuru se poore parts se banta hai.
- `photos/trip/goa` label wali file `photos` me, `photos/trip` me aur `photos/trip/goa` me gini jaati hai.
- `photo` koi `photos` ka prefix nahi hai, aur akela `trip` bhi `photos/trip` ka prefix nahi hai.

**Saari files ka total size batao, har file ek baar, aur phir wo `k` labels jinme sabse zyada size hai.** Har prefix is list ka ek label hai. Bade size wala label pehle aata hai. Size barabar ho to **kam** files wala label pehle. Dono barabar hon to alphabetical order me pehla label pehle: `/` har letter se pehle aata hai, to `a` pehle hai `a/b` se, aur `a/b` pehle hai `ab` se.

Function `heaviestLabels(n, k, sizes, labels)` likho (Python aur C me: `heaviest_labels`).
