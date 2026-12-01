Ye jaal bina warning ke compile hote hain aur sirf kuch tests par fail hote hain.

**C++:**

- Missing key par `m[key]` use value 0 ke saath insert kar deta hai. Padhne ke liye `m.count(key)` ya `m.find(key)` lo.
- `multiset::erase(x)` har copy hata deta hai. 1 copy ke liye: `ms.erase(ms.find(x))`, ye check karke ki `find` `end()` nahi hai.
- `priority_queue` max-heap hai. Sabse chhota top par chahiye to `greater<int>` jodo.
- `size()` unsigned hai: khaali vector par `v.size() - 1` lagbhag 1.8 · 10^19 hai, −1 nahi. `(int)v.size() - 1` likho.
- `set` par `lower_bound(s.begin(), s.end(), x)` O(n) hai. Member `s.lower_bound(x)` O(log n) hai.

**Java:**

- `Integer == Integer` objects compare karta hai. −128 se 127 tak ki values cache hoti hain, to `==` chhote tests pass karta hai aur 1000 par fail. `.equals()` lo.
- `floorKey`, `ceilingKey`, `floor`, `ceiling` aur `get` kuch fit na ho to `null` lautate hain; phir `int k = tm.floorKey(x);` `NullPointerException` phenkta hai. `Integer` rakho aur check karo.
- `PriorityQueue` min-heap hai, C++ ka ulta. Sabse bada top par chahiye to `Collections.reverseOrder()` do.
- `ArrayDeque` `null` nahi leta. −1 jaisa sentinel rakho.
- `List<Integer>` par `list.remove(1)` index 1 hatata hai. Value ke liye: `list.remove(Integer.valueOf(1))`.
- `(a, b) -> b - a` 2 · 10^9 aur −2 · 10^9 jaisi values par overflow hota hai. `Integer.compare(b, a)` likho.

Program 8 jaal ka surakshit roop dikhata hai; dono versions wahi 9 lines print karte hain.

> **Note:** Hash containers sirf average me O(1) hain. Hacks wale judge par hash solution TLE de to `map` / `TreeMap` par jao.
