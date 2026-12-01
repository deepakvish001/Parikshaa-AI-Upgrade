**C++:**

- `priority_queue<int>` **max**-heap hai; min-heap `priority_queue<int, vector<int>, greater<int>>` hai.
- `pop()` kuch nahi lautata: pehle `top()` ya `front()` padho. Khaali container par ye 3 undefined behaviour hain, pakadne ke liye koi exception nahi.
- Comparator true lautata hai jab a, b ke **baad** nikle, `sort` ke ehsaas ka ulta. Ye strict "less than" hona chahiye: `a > b` ki jagah `a >= b` undefined behaviour hai.
- Koi iteration nahi, `clear()` nahi, search nahi, "priority badlo" nahi. Reset: `pq = priority_queue<int>();`.

**Java:**

- `PriorityQueue` **min**-heap hai; max-heap ke liye `Collections.reverseOrder()` ya `(a, b) -> Integer.compare(b, a)`. `b - a` overflow ho sakta hai.
- Stacks aur queues ke liye `ArrayDeque`, `Stack` ya `LinkedList` nahi. Ye aur `PriorityQueue` `null` nahi lete.
- Khaali hone par `poll()` aur `peek()` `null` lautate hain, to `int x = pq.poll();` unboxing me `NullPointerException` phenkta hai.
- Elements boxed `Integer` objects hain: 10^6 values ke liye `int[]` se kai guna memory.

> **Note:** `PriorityQueue` par iterate ya use print karna heap array dikhata hai, sorted kram nahi.
