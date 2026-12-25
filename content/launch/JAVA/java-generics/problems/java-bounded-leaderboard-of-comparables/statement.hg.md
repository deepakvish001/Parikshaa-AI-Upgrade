Kisaan mele mein ek board `k` sabse bhaari entries dikhata hai. Do boards hain: ek sirf pumpkins ka, aur ek open board kisi bhi fasal ka. `Pumpkin` aur `Melon`, `Produce` ko extend karte hain, aur `Produce implements Comparable<Produce>` sirf weight se.

**Class `Board<T extends Comparable<? super T>>` likho.** `compareTo` se badi value behtar hai. Barabar entries mein pehle aayi hui aage rehti hai.

- `Board(int k)` `k` jagahon wala khaali board banata hai.
- `boolean add(T x)` `x` ko uski jagah rakhta hai. Agar phir `k` se zyada entries ho jaayein to aakhri wali nikal jaati hai. Iske baad `x` board par ho to `true` return karo.
- `void addAll(Collection<? extends T> more)` unhe ek-ek karke, order mein jodta hai.
- `void copyTo(Collection<? super T> out)` entries ko `out` mein jodta hai, sabse behtar pehle.
- `T takeBest()` sabse behtar entry ko hata kar return karta hai, ya board khaali ho to `null`.
- `int size()` entries ki ginti hai.

Class ke aas paas ka program likha hua hai.
