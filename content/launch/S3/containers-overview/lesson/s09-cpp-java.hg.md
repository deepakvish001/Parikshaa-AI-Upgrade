Dono languages me ideas ek hi hain; naam, defaults aur chhupe kharch alag hain.

| Zaroorat | C++ | Java |
|---|---|---|
| Badhne wali list | `vector<int>` | `ArrayList<Integer>` (boxed) ya size ke saath apna `int[]` |
| Dono sire | `deque<int>` (`[i]` bhi hai) | `ArrayDeque<Integer>` (index nahi, `null` nahi) |
| Fixed size | `array<int, N>` ya `int a[N]` | `int[]`, `long[]` |
| 2 values saath | `pair<int, int>` | `record`, ya `int[]` / `long[]` |
| 3 ya zyada values | `tuple<...>` ya `struct` | `record` |
| Ek-ek karke chalo | `for (auto& x : v)` | `for (int x : list)` |
| Wahin banao | `emplace_back(a, b)` | `add(new Edge(a, b))` |

**C++:** `vector`, `deque` aur `array` lagbhag har sequence ka kaam kar dete hain, aur `pair` aur `tuple` bina kuch kiye lexicographic tulna karte hain. Loops chhote rakhne ke liye `auto` aur range-for likho, aur strings ki copy se bachne ke liye `const auto&`. `emplace_back` item ko uske arguments se wahin banata hai. Function ke andar declare kiya bada `array` stack par rehta hai aur use overflow kar sakta hai; bade arrays global banao, ya `vector` lo.

**Java:** lists ke liye `ArrayList` aur stacks, queues aur dono-siron wali lines ke liye `ArrayDeque` lo; `Stack` aur `LinkedList` ko chhod do. `int[]` halka hai aur 0 se shuru hota hai; `Integer[]` har item ka 1 reference plus 1 object hai aur `null` se bhara shuru hota hai. Pair ke liye `record` likho jab naam, `equals` ya map key ki tarah use chahiye, aur `int[]` ya `long[]` jab sirf speed chahiye aur values kabhi `HashSet` ya `HashMap` me nahi jaatin.

> **Note:** `int[]` par `Arrays.sort` ek quicksort use karta hai jise khaas tests O(n²) tak dhakel sakte hain, jabki `Integer[]` ya `List` par ye merge par bana sort use karta hai jo hamesha O(n log n) hai. Agla chapter dikhata hai ki iska kya karein.
