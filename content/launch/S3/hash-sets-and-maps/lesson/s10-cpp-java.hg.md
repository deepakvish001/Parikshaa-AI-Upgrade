**C++:**

- `m[key]++` contest ki sabse aam line hai: nayi key 0 se shuru hoti hai, phir badhti hai.
- **`m[key]` se padhna insert karta hai.** Gayab `x` par `if (m[x] > 0)` `x` ko 0 ke saath jod deta hai, to size badhta hai, aur `const` map par ye compile nahi hota. `m.count(x)`, `m.find(x)`, ya C++20 me `m.contains(x)` se padho.
- `unordered_set<int>` me `insert`, `count`, `find`, `erase` hain; `insert(x).second` batata hai ki `x` naya tha ya nahi.
- `pair` ka built-in hash nahi hai. `map` lo, ya 2 ints ko 1 `long long` me pack karo.
- GCC ka `std::hash<int>` number khud lautata hai, to bane hue tests kai keys ko 1 bucket me dhakel sakte hain. Anti-hash tests aur custom hashes S4 `hashing-pitfalls` me hain.

**Java:**

- `HashMap<Integer,Integer>` har key aur value ko box karta hai, aur har entry ek node object hai: `int[]` se kai guna memory, aur dheema. Chhoti integer keys ke liye array lo.
- `getOrDefault(k, 0)` default ke saath padhta hai, `merge(k, 1, Integer::sum)` ginta hai, `computeIfAbsent(k, z -> new ArrayList<>())` pehli baar par list banata hai. Gayab key par `get` `null` deta hai, to `int c = m.get(k)` `NullPointerException` phenkta hai.
- **equals/hashCode contract:** jo objects `equals` hain unka `hashCode` same hona chahiye. Dono override karo, ya `record` lo. Map me daalne ke baad key kabhi mat badlo.
- **Iteration order tay nahi hai**; capacity ya Java version ke saath badal sakta hai. `LinkedHashMap` insertion order rakhta hai, `TreeMap` sorted order. Is lesson ka har program print se pehle keys sort karta hai.
- Java 8 se 8 se zyada keys ki chain (kam se kam 64 buckets ki table me) ek chhota tree ban jaati hai. Isse bure hashes ka nuksaan kam hota hai, par ye O(1) ka vaada nahi hai.

> **Note:** 2 `Integer` values ko `.equals` se ya `int` ki tarah milao. `==` references milata hai aur −128 se 127 ke bahar fail ho sakta hai.
