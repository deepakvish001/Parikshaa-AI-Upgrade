**C++:**

- `multiset::erase(x)` x ki **saari** copies hataata hai. 1 copy ke liye: `auto it = ms.find(x); if (it != ms.end()) ms.erase(it);`.
- Gayab key par `m[key]` use khaali value ke saath insert kar deta hai. Map badle bina padhne ke liye `count`, `find` ya `contains` (C++20) use karo.
- `set` ya `map` par `std::lower_bound(s.begin(), s.end(), x)` O(n) hai; `s.lower_bound(x)` O(log n). `upper_bound` ke liye bhi yahi.
- Bound `end()` ho sakta hai, aur `prev(it)` ko `it != begin()` chahiye. Galat iterator padhna undefined behaviour hai, aksar wrong answer, crash nahi.
- Set ki keys `const` hain: ek badalne ke liye use erase karo aur nayi value insert karo.

**Java:**

- `floor`, `ceiling`, `higher`, `lower`, `floorKey`, `ceilingKey` jaise calls jawab na ho to `null` lautate hain, to `int k = m.floorKey(x);` unboxing ke waqt `NullPointerException` phenkta hai. `Integer` me rakho aur test karo. `first()` aur `firstKey()` khaali hone par `NoSuchElementException` phenkte hain.
- `TreeSet` duplicates nahi rakhta: maujood value ka `add` false lautata hai. Repeats ke liye count map lo.
- `pollFirstEntry()` aur `pollLastEntry()` sabse chhoti ya sabse badi entry O(log n) me nikaalte hain, ya `null` dete hain.
- `subMap`, `headMap` aur `tailMap` **views** hain: view se badlaav map badalta hai, aur ulta bhi. View ki range ke bahar ki key `IllegalArgumentException` phenkti hai.
- Keys aur values tree nodes me boxed objects hain: saade arrays se kai guna memory.

> **Note:** 2 `Integer` results ko `.equals` se compare karo, `==` se nahi, jo references compare karta hai aur −128 se 127 ke bahar fail ho sakta hai.
