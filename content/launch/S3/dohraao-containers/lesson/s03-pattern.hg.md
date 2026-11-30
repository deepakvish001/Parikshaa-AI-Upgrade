Container se nahi, operations se shuru karo. Likho ki program baar-baar kya karta hai, phir wo auzaar chuno jo sab kuch sasta banaye.

| Problem ko chahiye | C++ / Java | Cost |
|---|---|---|
| Index se access | `vector` / `ArrayList` | O(1) |
| "Pehle dekha?", har key ki ginti, kram nahi | `unordered_set`, `unordered_map` / `HashSet`, `HashMap` | O(1) average |
| Sorted kram, sabse chhota, sabse paas ≥ x | `set`, `map` / `TreeSet`, `TreeMap` | O(log n) |
| Wahi, duplicates ke saath | `multiset` / value → count ka `TreeMap` | O(log n) |
| Sirf sabse achha item, baar-baar | `priority_queue` / `PriorityQueue` | O(log n) |
| Last in, first out | `stack` / `ArrayDeque` | O(1) |
| First in, first out, ya dono kinare | `queue`, `deque` / `ArrayDeque` | O(1) |
| Na badalne wala data, kai "≤ x kitne?" | sorted `vector` + `lower_bound` / sorted array + apna bound | O(log n) |

3 sawaal zyaadatar cases tay kar dete hain. Kram chahiye? Nahi to hash. Sirf sabse achha lena hai, ya koi bhi value hatani hai? Sabse achha matlab heap; koi bhi value matlab tree. Values repeat hoti hain? To `multiset`, ya Java me counts ka `TreeMap`.

**Hal kiya udaharan 1: alag-alag visitors.** 10^9 tak ki n ids aati hain. Print karo kitni alag hain aur pehli id jo 2nd baar aati hai. Operations "add" aur "pehle dekha?" hain, kram nahi chahiye, to hash set jeetta hai: har id par O(1) average.

> **Note:** Java ka `seen.add(x)` `false` lautata hai jab x pehle se ho, to 1 call dono kaam karti hai.
