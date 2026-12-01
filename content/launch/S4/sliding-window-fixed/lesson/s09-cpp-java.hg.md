**C++:**

- Letters ke liye `int cnt[26] = {0};` aur `cnt[c - 'a']` ek `map` ya `unordered_map` se tez hai.
- `map` ke saath count 0 hone par key erase karo: `if (--m[x] == 0) m.erase(x);`. Tab `m.size()` kismon ki ginti hai.
- Missing key par `m[x]` use count 0 ke saath **bana deta** hai. Sirf dekhne ke liye `m[x]` padhna map ko bada kar sakta hai. Dekhne ke liye `m.count(x)` ya `find` use karo.
- Values badi ho sakti hon to sum `long long` me rakho. 10^9 ki k values k ke 3 hote hi 2^31 - 1 paar kar jaati hain.

**Java:**

- `int[] cnt = new int[26];` 0 se shuru hota hai aur letters ke liye sabse achha hai.
- `HashMap` ke saath count 0 hone par `m.remove(key)` call karo. Agar sirf 0 store karoge, to `m.size()` us key ko ab bhi ginega, aur kismein galat hongi.
- `m.merge(x, 1, Integer::sum)` ek call me 1 jodta hai. Ghataane ke liye `get` se padho, phir `remove` ya `put`.
- `HashMap<Character, Integer>` har value ko box karta hai. Ye chalta hai, par `int[26]` kai guna tez hai.
- Sum ke liye `long` use karo, C++ ki tarah. `int` chupchaap overflow hota hai.

> **Note:** Dono bhashaon me `size()` tabhi sahi hai jab count-0 keys hata di jaayein. Count array me ye jaal nahi, kyunki `kinds` tum khud rakhte ho.
