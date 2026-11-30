Priority queue hamesha "sabse accha" element pehle deti hai. Andar ek **binary heap** hai: ek array jo complete binary tree ki tarah kaam karta hai, har parent apne 2 children se bura nahi. Sabse accha element index 0 par hai, to use padhna O(1) hai; jodna ya hatana 1 element ko 1 raaste par chalata hai, O(log n).

2 languages **ulte defaults** chunti hain:

| | C++ `priority_queue<int>` | Java `PriorityQueue<Integer>` |
|---|---|---|
| default | **max**-heap | **min**-heap |
| doosri kism | `priority_queue<int, vector<int>, greater<int>>` | `new PriorityQueue<>(Collections.reverseOrder())` |
| jodo, top hatao, top padho | `push`, `pop` (`void`), `top` | `offer`, `poll`, `peek` |
| khaali | `top()` undefined behaviour hai | `poll()`, `peek()` `null` lautate hain |

Java max-heap `(a, b) -> Integer.compare(b, a)` bhi use kar sakta hai, par `(a, b) -> b - a` **nahi**: subtraction overflow ho sakta hai. a = 2000000000 aur b = −2000000000 ke liye b − a = −4000000000 ghoom kar +294967296 ban jaata hai, jo kehta hai "a, b ke baad", to "max-heap" pehle −2000000000 deta hai.

**Hal kiya udaharan 2: same numbers, 2 kism ke heap.** {5, 1, 8, 3, 9, 2} se max-heap 9 8 5 3 2 1 pop karta hai aur min-heap 1 2 3 5 8 9. C++ dono ko range se O(n) me banata hai, O(n log n) nahi: constructor "heapify" karta hai. Java ka `new PriorityQueue<>(collection)` bhi heapify karta hai, par sirf natural order me, to max-heap `addAll` se bharta hai: n adds, O(n log n). Aakhri line ±2000000000 par safe comparator dikhati hai.

> **Note:** Heap ka array **sorted nahi** hota. Java `PriorityQueue` ko print karna ya uspar loop karna heap array dikhata hai, jaise [1, 3, 8, 5, 6]. Sirf baar-baar `poll()` sorted kram deta hai.
