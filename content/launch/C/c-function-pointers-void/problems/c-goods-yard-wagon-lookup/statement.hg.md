Railway ke goods yard mein `n` wagons hain. Wagon number `i` (input ke order mein) ki ek `priority` aur ek `due` value hai, dono koi bhi `int`. Yard unki list banata hai: **zyada priority pehle**, phir **chhota due pehle**, phir chhota wagon number pehle. Uske baad clerk poochhte hain: is list mein priority `p` aur due `d` wale wagons kahan hain, aur kitne hain?

**Teen functions likho.** Wagon hai `struct Wagon { int priority, due, id; }`.
- `int cmpWagon(const void *a, const void *b)`: list ka order, `qsort` ke liye.
- `int cmpKey(const void *key, const void *item)`: sirf priority aur due compare karta hai, usi order mein; `0` matlab same pair. Ye `bsearch` ke saath bhi chalta hai.
- `void findRange(const struct Wagon *list, size_t n, const struct Wagon *key, size_t *first, size_t *count)`: sorted list mein key wale pair ke wagons ki ginti `*count` mein aur unme se pehle ki position (0 se) `*first` mein rakhta hai. Koi na ho to `*count` `0` hota hai.

`main` sort karta hai, wagon numbers print karta hai aur sawaal poochhta hai.
