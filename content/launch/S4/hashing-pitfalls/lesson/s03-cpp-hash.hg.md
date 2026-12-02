Fix ye hai ki `hash(key)` aisa ho jiski planning test na kar sake. 2 steps ye kaam karte hain:

1. **Bits ko mix karo.** splitmix64 ek 64-bit number leta hai aur use 2 multiplications aur 3 shifts se ulat-pulat kar deta hai, to ek jaisi dikhne wali keys (sab 172933 ke multiples) ko random jaise dikhne wale hashes milte hain.
2. **Run time par chuna seed jodo.** Agar mixing fixed hoti, to tumhara code padhne wala hacker phir bhi takraane wali keys nikaal leta. Mix karne se pehle, program shuru hone par clock se padha ek number jodne se har run alag hash use karta hai.

```cpp
struct SafeHash {
    static unsigned long long mix(unsigned long long x) {
        x += 0x9e3779b97f4a7c15ULL;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
        return x ^ (x >> 31);
    }
    size_t operator()(unsigned long long x) const {
        static const unsigned long long SEED = chrono::steady_clock::now().time_since_epoch().count();
        return mix(x + SEED);
    }
};
unordered_map<long long, int, SafeHash> cnt;
```

Teesra template argument map ko `SafeHash` use karne ko kehta hai. `static` seed ek hi baar, pehli call par, padha jaata hai. Hal kiye udaharan 1 me `SafeHash` ke saath sabse bhari bucket me 85500 ki jagah mutthi bhar keys thi.

**`reserve(n)`** insert se pehle n keys ke liye kaafi buckets bana deta hai, to map badhte hue baar-baar rehash nahi karta. Isse har test par time bachta hai. Ye akela **bachaav nahi** hai: plain hash ke saath `reserve` bhi usi list se prime chunta hai, aur test us prime ke multiples use kar sakta hai. Dono use karo: hamlon ke khilaaf `SafeHash`, speed ke liye `reserve`.

**Hashing kab chhodo.** Agar problem me open hacks hain, ya tumhe apne hash par shak hai, to worst-case guarantee wala structure zyaada safe hai:

- `map<long long, int>` har operation me O(log n) leta hai, hamesha. 2 · 10^5 operations ke liye ye lagbhag 4 · 10^6 steps hain.
- **Sort karke scan** barabar values ko O(n log n) me ginta hai, bina kisi hash ke, aur aksar sabse tez hota hai.
- Agar values chhoti hain (lagbhag 10^7 tak), to counts ka array har map ko hara deta hai.

`pair<int, int>` key ke liye `std::hash<pair>` exist nahi karta, to `unordered_map<pair<int,int>, int>` compile nahi hota. Ya to pair ko 1 `long long` me pack karo (section 5) aur `SafeHash` use karo, ya pair ke liye ek hash struct likho jo pack aur mix kare.
