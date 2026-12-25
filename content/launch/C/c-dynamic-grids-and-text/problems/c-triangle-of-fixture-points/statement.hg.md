`n` school teams aapas mein khelti hain. Teams `a` aur `b` ke fixture ke points wahi hain jo `b` aur `a` ke, isliye wo **ek hi baar** rakhe jaate hain. Team ka apne saath wala fixture uske practice points rakhta hai.

Table ek triangle hai: row `i` mein theek `i + 1` numbers hain, partners `0` se `i` tak, aur har row apna alag block hai.

**Ye chaar functions likho.**

- `int **make_table(int n)`: `n` row pointers, row `i` mein `i + 1` zeros.
- `int *slot(int **table, int a, int b)`: teams `a` aur `b` wale number ka address, kisi bhi order mein.
- `int team_total(int **table, int n, int a)`: team `a` ke saare fixtures ka sum, har ek ek baar, practice points bhi.
- `void free_table(int **table, int n)`: sab kuch free karo.

Inke aas paas ka program likha hua hai. Row `i` mitane ke liye wo us row par `free` call karta hai aur wahan utni hi lambi nayi zero row rakhta hai.
