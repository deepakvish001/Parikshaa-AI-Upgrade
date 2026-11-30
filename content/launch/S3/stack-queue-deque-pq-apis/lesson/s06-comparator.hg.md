Asli tasks jobs ko deadline se, edges ko weight se, ya players ko score aur phir naam se order karte hain. Dono languages comparator leti hain, par use **ulte** tareeke se padhti hain.

**C++:** 3rd template argument ek type hai jiska `operator()(a, b)` matlab hai "a, b se chhota hai", aur **sabse bada** top par jaata hai. To true lautao jab a ko b ke **baad** nikalna chahiye. Pairs ke liye `greater<pair<int, int>>` 1st value, phir 2nd compare karta hai aur min-heap deta hai: Dijkstra ka aam chunaav.

**Java:** ek `Comparator` do. **Negative** result ka matlab a **pehle** niklega, sorting jaisa. Ise `Integer.compare` se banao, subtraction se kabhi nahi.

| Pehle chahiye | C++: true jab | Java comparator |
|---|---|---|
| sabse chhota | `a > b` (`greater<T>`) | natural order |
| sabse bada | `a < b` (default `less<T>`) | `Integer.compare(b, a)` |
| sabse oonchi priority, phir sabse chhota id | `a.pri < b.pri`, barabari par `a.id > b.id` | `compare(b.pri, a.pri)`, barabari par `compare(a.id, b.id)` |

**Hal kiya udaharan 3: priority aur id se tasks, aur pair min-heap.** 5 tasks (9,103) (5,99) (5,102) (2,100) (2,101) kram me nikalte hain. Priority 5 wale 2 tasks id ke kram me aate hain kyunki comparator barabari todta hai; heap **stable nahi** hota, to iske bina unka kram tay nahi. 2nd hissa pairs ka min-heap hai: C++ me `greater`, Java me `int[]` par 2-field comparator.
