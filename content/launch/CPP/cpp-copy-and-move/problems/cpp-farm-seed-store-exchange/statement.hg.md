**Class `SeedStore` likho**, jo beej ki bories ke weights ke `new int[n]` array ka malik ho. Farm mein `k` stores hain.
- `SeedStore(int n, int start)` `n` bories, weights `start`, `start+1`, ..., `start+n-1`.
- Copy (constructor) aur `a = b` se `a` ko same weights wala **apna** array milta hai. `a = a` kuch nahi badalta.
- `a = b` ke dauraan memory khatam ho to `a` **bilkul pehle jaisa** rahe.
- `swap(a, b)` do stores badalta hai, bina weight copy kiye aur bina memory maange.
- `int size() const`, `int get(int p) const`, `void set(int p, int v)`, `p` `0` se.
- Destructor array free karta hai. Koi leak na ho.

Bahar ka program maujood arrays ginta hai aur agla `new int[...]` fail kara sakta hai.
