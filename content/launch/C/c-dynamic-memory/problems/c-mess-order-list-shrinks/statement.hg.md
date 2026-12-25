Mess din ke orders ek list mein rakhta hai jo badhti hai aur chhoti bhi hoti hai. Type hai `typedef struct { int *data; int size; int cap; } List;` aur khaali list `{NULL, 0, 0}` hai.

**Ye chaar functions likho.**

- `void list_push(List *a, int x)`: `x` ko ant mein jodo. Bhari ho to `cap` `0` hone par naya `cap` `1` hai, warna purane ka double.
- `int list_pop(List *a)`: aakhri order hatao aur use return karo, list khaali ho to `-1` do. Hatane ke baad agar `cap > 1` aur `size <= cap / 4` ho, to `cap` aadhi karo (`cap / 2`).
- `int list_get(const List *a, int i)`: position `i` ka order, `0` se ginti, ya na ho to `-1`.
- `void list_free(List *a)`: block wapas karo aur list ko phir khaali banao.

`resize(p, bytes)` (`realloc` jaisa, `bytes` `0` se zyada) aur `give_back(p)` (`free` jaisa) use karo. Wo tumhare blocks ginte hain.
