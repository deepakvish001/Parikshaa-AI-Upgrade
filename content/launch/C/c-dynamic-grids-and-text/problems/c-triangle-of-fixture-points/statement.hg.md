`n` teams ke fixture points ki table ke chaar functions likho, jo triangle ki tarah rakhi jaati hai.

`a`, `b` ke points wahi hain jo `b`, `a` ke, isliye **ek hi baar** rakhe jaate hain. Team ka apne saath wala fixture practice points rakhta hai. Row `i` mein theek `i + 1` numbers hain, partners `0` se `i` tak, aur har row alag block hai.

- `int **make_table(int n)`: `n` row pointers, row `i` mein `i + 1` zeros.
- `int *slot(int **table, int a, int b)`: teams `a` aur `b` wale number ka address, kisi bhi order mein.
- `int team_total(int **table, int n, int a)`: team `a` ke saare fixtures ka sum, har ek ek baar, practice points bhi.
- `void free_table(int **table, int n)`: sab free karo.

Diya hua program row `i` mitane ke liye us par `free` call karke utni hi lambi nayi zero row rakhta hai.
