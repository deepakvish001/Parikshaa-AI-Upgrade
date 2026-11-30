Poora module 1 page par:

| Auzaar | C++ | Java | Kis me tez | Cost |
|---|---|---|---|---|
| Dynamic array | `vector` | `ArrayList` | index, aakhir me add | O(1); beech me insert O(n) |
| Sort | `sort` + comparator | `Arrays.sort`, `Collections.sort` + `Comparator` | aapka banaya koi bhi kram | O(n log n) |
| Hash set aur map | `unordered_set`, `unordered_map` | `HashSet`, `HashMap` | "pehle dekha?", har key ki ginti | O(1) average, kram nahi |
| Ordered set aur map | `set`, `map`, `multiset` | `TreeSet`, `TreeMap` | sorted kram, sabse chhota, sabse paas ≥ x | O(log n) |
| Stack, queue, deque | `stack`, `queue`, `deque` | `ArrayDeque` | kinare | O(1) |
| Priority queue | `priority_queue` (sabse bada top par) | `PriorityQueue` (sabse chhota top par) | abhi ka sabse achha item | O(log n) add ya remove, O(1) dekhna |
| Library algorithms | `lower_bound`, `accumulate`, `unique` | `Arrays`, `Collections` | khoj, jod, ginti | O(log n) khoj, O(n) scan |

3 baatein sab jodti hain. Har container kuch operations me tez hai aur baaki me dheema, to koi best container nahi, sirf best fit hai. 2 languages wahi auzaar alag naamon aur kuch alag defaults ke saath deti hain. Aur chhupi costs maayne rakhti hain: Java me boxing, aur `set` par free `lower_bound` jo O(n) chalta hai.
