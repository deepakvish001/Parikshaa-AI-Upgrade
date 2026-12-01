**C++:**

- `pre` aur jawab ko `long long` me rakho. `int` ke saath 10^9 ki 2·10^5 values overflow karti hain, aur 2 alag prefixes ghoomkar ek hi `int` par aa sakte hain.
- `unordered_map<long long, int> seen; seen.reserve(2 * n);` buckets ek hi baar alag rakh deta hai.
- Padhne ke liye `seen.find(pre - k)` ya `seen.count(pre - k)` lo. `seen[pre - k]` gayab key ko 0 ke saath daal deta hai, aur map aisi keys se bhar jaata hai jo kisi ne nahi daali.
- "Sabse lamba" ke liye sirf tab store karo jab key na ho: `if (!first.count(pre)) first[pre] = i;`, ya `first.emplace(pre, i);`, jo key maujood ho to kuch nahi karta.
- Safe remainder: `((pre % k) + k) % k`. Akela `pre % k` negative `pre` ke liye negative hota hai.

**Java:**

- `long pre` ke saath `HashMap<Long, Integer>` lo. `int` prefix overflow karta hai, aur ginti 2147483647 se aage ja sakti hai, to `count` ek `long` hai.
- **Chupchaap chook.** `HashMap<Long, Integer>` ke saath `int x` ke liye `seen.getOrDefault(x, 0)` x ko `Integer` me box karta hai. `Integer` kabhi `Long` ke barabar nahi hota, to lookup hamesha 0 lautata hai. Koi error nahi, bas galat jawab. Har key expression ko `long` banao: `long pre` ke saath `pre - k` safe hai.
- Map ko `seen.put(0L, 1)` se shuru karo. `Long` key ke liye `seen.put(0, 1)` compile nahi hota, jo achha hai.
- `merge(pre, 1, Integer::sum)` ginta hai. `putIfAbsent(pre, i)` pehla index rakhta hai.
- `Math.floorMod(pre, k)` 0 se k - 1 tak remainder deta hai, negative `pre` ke liye bhi.
- Boxed `HashMap` lagbhag 2·10^5 kadam time me sambhalta hai. Chhoti key range ke liye, jaise mod 100 wala remainder, `int[]` ya `long[]` tez hai.

> **Note:** Dono languages `pre - k` us prefix se nikaalti hain jo tumhare paas pehle se hai. Kabhi prefix array dobara bana kar loop me use mat dhoondho: wo phir se O(n²) brute force hai.
