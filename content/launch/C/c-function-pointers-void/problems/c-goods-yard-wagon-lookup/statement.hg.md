`n` wagons sort karo, phir dhoondho ki diye `priority` aur `due` wale wagons list mein kahan hain.

Wagon number `i` input ka `i`-th wagon hai; `priority` aur `due` koi bhi `int`. Order hai **zyada priority pehle**, phir **chhota due pehle**, phir chhota wagon number pehle. Wagon hai `struct Wagon { int priority, due, id; }`.

**Teen functions likho.**
- `int cmpWagon(const void *a, const void *b)`: list ka order, `qsort` ke liye.
- `int cmpKey(const void *key, const void *item)`: sirf priority aur due compare karta hai, usi order mein; `0` matlab same pair. Ye `bsearch` ke saath bhi chalta hai.
- `void findRange(const struct Wagon *list, size_t n, const struct Wagon *key, size_t *first, size_t *count)`: sorted list mein key ke pair `p`, `d` wale wagons ki ginti `*count` mein aur unme se pehle ki position (0 se) `*first` mein rakhta hai. Koi na ho to `*count` `0` hota hai.

`main` sort karta hai, wagon numbers print karta hai aur sawaal poochhta hai.
