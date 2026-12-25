Ek kisan ke `m` khet hain. Har khet ki bori ke wazan ki apni list hai, aur lists ki lambai bahut alag alag hai.

**`struct Farm { struct Row *rows; int m; }` ke functions likho,** jahan `struct Row { int *a; int n; int cap; long long sum; }`.

- `void farm_make(struct Farm *f, int m)` `m` khali rows banata hai.
- `void farm_push(struct Farm *f, int r, int w)` row `r` mein wazan `w` jodta hai.
- `int farm_pop(struct Farm *f, int r)` row `r` ka aakhri wazan hata kar return karta hai, khali ho to -1.
- `void farm_clear(struct Farm *f, int r)` row `r` khali karta hai.
- `void farm_free(struct Farm *f)` sab free karta hai.

Har row ka `n` aur `sum` sahi rakho. **Khali row ke paas koi block nahi hona chahiye** (`farm_pop` ke baad bhi). `xmalloc`, `xcalloc`, `xrealloc`, `xfree` use karo. Row table ek block hai; `main` use ghata kar print karta hai ki rows ne kitne blocks pakde hain. Isliye ek row zyada se zyada ek block use karti hai.
