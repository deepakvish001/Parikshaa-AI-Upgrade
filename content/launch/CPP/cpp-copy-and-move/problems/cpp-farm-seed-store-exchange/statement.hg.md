Ek farm apne beej ki bories ke weights `k` stores mein rakhta hai. Har store `new int[n]` se bana apna array rakhta hai.

**Class `SeedStore` likho**, jo us array ka malik ho:
- `SeedStore(int n, int start)` `n` bories banata hai, weights `start`, `start+1`, ..., `start+n-1`.
- Copy (constructor) aur assignment `a = b` se `a` ko same weights wala **apna** array milta hai. `a = a` kuch nahi badalta.
- Agar `a = b` ke dauraan memory khatam ho jaaye, to `a` **bilkul pehle jaisa** rehna chahiye.
- `swap(a, b)` do stores ko aapas mein badalta hai. Ismein koi weight copy nahi hona chahiye aur memory nahi maangni chahiye.
- `int size() const`, `int get(int p) const` aur `void set(int p, int v)`, `p` `0` se.
- Destructor array free karta hai. Koi memory leak nahi honi chahiye.

Class ke aas paas ka program likha hua hai. Wo maujood arrays ginta hai aur agla `new int[...]` fail bhi kara sakta hai.
