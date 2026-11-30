Real tasks order jobs by deadline, edges by weight, or players by score and then name. Both languages take a comparator, but read it in **opposite** ways.

**C++:** the 3rd template argument is a type whose `operator()(a, b)` means "a is less than b", and the **largest** goes on top. So return true when a should come out **after** b. For pairs, `greater<pair<int, int>>` compares the 1st value, then the 2nd, and gives a min-heap: the usual choice for Dijkstra.

**Java:** pass a `Comparator`. A **negative** result means a comes out **first**, as in sorting. Build it from `Integer.compare`, never from subtraction.

| Want first | C++: true when | Java comparator |
|---|---|---|
| the smallest | `a > b` (`greater<T>`) | natural order |
| the largest | `a < b` (default `less<T>`) | `Integer.compare(b, a)` |
| highest priority, then smallest id | `a.pri < b.pri`, on a tie `a.id > b.id` | `compare(b.pri, a.pri)`, on a tie `compare(a.id, b.id)` |

**Worked example 3: tasks by priority and id, and a pair min-heap.** 5 tasks come out as (9,103) (5,99) (5,102) (2,100) (2,101). The 2 tasks with priority 5 follow the id because the comparator breaks the tie; a heap is **not stable**, so without it their order is not fixed. The 2nd part is a min-heap of pairs: `greater` in C++, a 2-field comparator on `int[]` in Java.
