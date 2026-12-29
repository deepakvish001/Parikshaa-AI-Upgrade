Saari files ka total size aur wo `k` folder labels batao jinme sabse zyada size hai. Har file ka ek `size` aur ek label hai: 1 se 3 parts jo `/` se jude hain, jaise `photos/trip/goa`.

- File ka poora size uske label ke **har prefix** me gina jaata hai. Prefix shuru se poore parts se banta hai.
- `photos/trip/goa` wali file `photos`, `photos/trip` aur `photos/trip/goa` me gini jaati hai.
- `photo` koi `photos` ka prefix nahi, aur akela `trip` bhi `photos/trip` ka prefix nahi.

**Saari files ka total size batao, har file ek baar, aur phir wo `k` labels jinme sabse zyada size hai.** Har prefix is list ka ek label hai. Bada size pehle. Size barabar ho to **kam** files wala pehle. Dono barabar hon to alphabetical order: `/` har letter se pehle aata hai, to `a` pehle hai `a/b` se, aur `a/b` pehle hai `ab` se.

Function `heaviestLabels(n, k, sizes, labels)` likho (Python aur C me: `heaviest_labels`).
