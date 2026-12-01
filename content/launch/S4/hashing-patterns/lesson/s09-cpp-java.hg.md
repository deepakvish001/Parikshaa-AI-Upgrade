**C++:**

- `unordered_map<long long, int> m; m.reserve(2 * n);` buckets ek baar me rakh deta hai, taaki badhte hue map baar-baar rehash na kare. `reserve` inserts se pehle call karo.
- `m[x]++` gaayab key ko 0 ke saath banata hai, phir 1 jodta hai. `int c = ++m[x];` usi kadam me nayi ginti deta hai.
- **`m[x]` se padhna insert karta hai.** Sirf padhne ke liye `m.find(x)` ya `m.count(x)` lo. Warna gaayab complement ka har lookup ek bekaar key jod deta hai.
- Pair ki ginti `long long` me rakho, aur guna bhi usi me karo: `1LL * c * (c - 1) / 2`.
- `pair<int,int>` ka `unordered_map` ke liye koi hash nahi. Use 1 `long long` me pack karo, ya `map` lo.
- C++ me `-7 % 3` `-1` hai. Jab key 0 se k - 1 tak chahiye, tab `((x % k) + k) % k` lo.

**Java:**

- `HashMap<Integer, Integer>` har key aur ginti ko objects me box karta hai. Ye `int[]` se kai guna dheema aur bada hai. Chhoti keys ke liye array chuno, aur map se lagbhag 2·10^5 items time me sambhalne ki ummeed rakho, 10^7 ki nahi.
- `getOrDefault(k, 0)` default ke saath padhta hai. `merge(k, 1, Integer::sum)` ginta hai aur nayi ginti lautata hai.
- `computeIfAbsent(key, k -> new ArrayList<>())` pehle use par group ki list banata hai.
- Word ki signature: `char[] c = w.toCharArray(); Arrays.sort(c); String key = new String(c);`.
- `int c = m.get(k);` gaayab key par `NullPointerException` deta hai, kyunki `get` `null` lautata hai. `getOrDefault` lo.
- `Math.floorMod(x, k)` negative x ke liye bhi 0 se k - 1 tak ka remainder deta hai.
- 2 `Integer` counts ko `int` ki tarah ya `.equals` se compare karo. 2 `Integer` objects par `==` 127 ke upar fail ho sakta hai.

> **Note:** Dono languages hash map ko kisi tay kram me nahi chalti. Jab bhi output ka kram zaroori ho, keys sort karo, ya `map`, `TreeMap` ya `LinkedHashMap` lo.
