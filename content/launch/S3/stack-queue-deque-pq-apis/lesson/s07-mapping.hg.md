Same ideas 2 sets of naamon ke neeche, har call ki cost ke saath:

| Kaam | C++ | Java | Cost |
|---|---|---|---|
| stack | `stack<T>` (`deque` ke upar) | `Deque<T> s = new ArrayDeque<>()` | |
| push, top padho, pop | `push`, `top`, `pop` (`void`) | `push`, `peek`, `pop` (value lautata hai) | O(1) |
| queue | `queue<T>` (`deque` ke upar) | `Queue<T> q = new ArrayDeque<>()` | |
| jodo, front padho, hatao | `push`, `front`, `pop` | `offer`, `peek`, `poll` | O(1) |
| deque ke sire | `push_front`, `pop_back`, `front`, `back` | `offerFirst`, `pollLast`, `peekFirst`, `peekLast` | O(1) |
| index i | `d[i]` | nahi hai | C++ me O(1) |
| max-heap | `priority_queue<T>` | `new PriorityQueue<>(Collections.reverseOrder())` | |
| min-heap | `priority_queue<T, vector<T>, greater<T>>` | `new PriorityQueue<>()` | |
| heap: jodo, top hatao | `push`, `pop` | `offer`, `poll` | O(log n) |
| heap: top padho | `top` | `peek` | O(1) |
| n values se heap | range constructor | `new PriorityQueue<>(collection)` | O(n) |
| heap: koi bhi x hatao, contains | nahi milta | `remove(x)`, `contains(x)` | Java me O(n) |
| empty, size | `empty()`, `size()` | `isEmpty()`, `size()` | O(1) |
| khaali par padhna | undefined behaviour | `peek` / `poll`: `null`; `pop` / `remove`: exception | |

Java deque ki costs amortised hain: array bhar jaaye to wo ek bade array me jaata hai, jiski cost ek baar O(n) hai par average O(1) rehta hai. C++ `deque` fixed-size blocks me badhta hai, to wo kabhi apne saare elements copy nahi karta.
