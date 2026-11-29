**Class** ek type ka naksha hai. **Object** usse bani 1 cheez hai: `Point` class hai, aur (3, 4) aur (5, 5) uske 2 objects.

| Hissa | Kya hai | Point ka udaharan |
|---|---|---|
| Fields (data members) | Values jo har object ke paas hoti hain | `x`, `y` |
| Methods (member functions) | Code jo 1 object ke data par chalta hai | `dist2()`, (0, 0) se squared distance |

Class ke bina tum `dist2(x, y)` likhte ho aur har baar 2 numbers bhejte ho. Class ke saath kaam data ke paas baithta hai: `p.dist2()`, jahan `x` aur `y` ka matlab `p` ke fields hain.

DSA me ye kyun madad karta hai:

- **Bundle ka 1 naam.** `vector<Point>` 1 list hai, 2 lists nahi jinhe saath-saath chalna pade.
- **Niyam 1 jagah rehta hai.** Kaunsa edge pehle aaye, ye type ke andar ek baar likha jaata hai.
- **Containers tumhara type samajhte hain.** Jab wo apni tulna kar sake, to `sort`, `set`, `map` aur `priority_queue` (C++) ya `TreeSet`, `TreeMap` aur `PriorityQueue` (Java) use number ki tarah lete hain.
