Ek railway station par record boards hain. Har board sirf **ab tak ka sabse achha item** yaad rakhta hai, aur har board ke liye "sabse achha" ka matlab alag hai.

**Class template `Keeper<T, Compare>` likho**, jahan `Compare` na diya ho to `std::less<T>` ho:

- `Keeper(Compare c = Compare())` comparator object `c` rakhta hai aur khaali shuru hota hai.
- `void add(const T& x)`: pehla item best ban jaata hai. Baad wala item best ko tabhi badalta hai jab `c(x, best)` true ho.
- `const T& best() const` best item lautata hai (khaali board par ye kabhi call nahi hota).
- `int changes() const` batata hai ki best kitni baar set ya replace hua.

Iske aas paas ka program likha hua hai: wo alag alag types ke boards banata hai, kuch apne comparator ke saath, aur ek board ko copy bhi karta hai.
