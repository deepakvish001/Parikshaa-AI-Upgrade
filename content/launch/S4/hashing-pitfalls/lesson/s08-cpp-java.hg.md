Dono languages me ideas same hain. Jaal same nahi.

| topic | C++ | Java |
|---|---|---|
| integer key ka default hash | number khud | number, mix kiya hua (`h ^ (h >>> 16)`); `Long` apne 2 halves mod deta hai |
| bucket count | fixed list ka ek prime | 2 ki ek power |
| bhari hui bucket | list: har lookup O(n) | 8 se zyaada keys ke baad tree: O(log n) |
| safe hash | splitmix64 aur clock seed wala `SafeHash` | aam taur par zaroorat nahi |
| key ke roop me pair | `std::hash<pair>` nahi: `long long` me pack karo ya hash likho | ek `record`, ya `long` me pack karo |
| key ka kharcha | ek saada number | ek boxed object: zyaada memory, zyaada pointers |
| 2 counts compare karna | `int` par `==` theek hai | `Integer` par `==` objects compare karta hai: `.equals` ya `int` use karo |

**C++.** `SafeHash` ko ek baar apne template me daalo aur integer keys wale har `unordered_map` aur `unordered_set` ke liye use karo. Jab n pata ho to `reserve` bulao. `m[x]` missing key ko 0 ke saath insert kar deta hai, to sirf poochhne ke liye `m.count(x)` ya `m.find(x)` use karo. Jo counts 2^31 − 1 se aage ja sakte hain unhe `long long` me rakho.

**Java.** Tree buckets ki wajah se `Integer`, `Long` aur `String` keys ke liye `HashMap` anti-hash tests se safe hai. Uski kamzoriyan boxing aur `==` hain. Compare karne se pehle count ko `int` me padho. Bade inputs ke liye map banane ki jagah `long[]` sort karke scan karo; primitive array sort karne se laakhon chhote objects bhi bachte hain. Agar tum aisa `int[]` ya `long[]` sort karte ho jiske khilaaf test ne planning ki ho (pichhle chapter ka quicksort jaal), to pehle use shuffle karo.

**Dono.** Composite key 1 to 1 honi chahiye aur apne type me aani chahiye: 64 bits me multiply karo, aur negative values ke liye offset use karo.
