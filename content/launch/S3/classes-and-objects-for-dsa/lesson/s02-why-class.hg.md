**Class** ek type ka naksha hai. **Object** us naksha se bani 1 cheez hai. `Point` class hai; point (3, 4) aur point (5, 5) uske 2 objects hain.

Class 2 cheezein saath rakhti hai:

| Hissa | Kya hai | Point ka udaharan |
|---|---|---|
| Data (fields, jinhe members bhi kehte hain) | Wo values jo har object ke paas hoti hain | `x`, `y` |
| Kaam (methods, jinhe member functions bhi kehte hain) | Code jo 1 object ke data par chalta hai | `dist2()`, (0, 0) se squared distance |

Class ke bina tum ek free function `dist2(x, y)` likhte aur har baar 2 numbers bhejte. Class ke saath kaam data ke paas baithta hai, aur tum `p.dist2()` likhte ho. Method ke andar `x` aur `y` ka matlab hai `p` ka `x` aur `y`, wo object jis par tumne method bulaya.

DSA me isse kya fayda? 3 kaaran:

- **Ek bundle ka 1 naam.** `vector<Point>` points ki ek list hai, numbers ki 2 lists nahi jinhe saath-saath chalna pade.
- **Niyam 1 jagah rehte hain.** Point ko kaise naapein, ya kaunsa edge pehle aaye, ye type ke andar ek baar likha jaata hai. Har loop aur har `sort` wahi niyam use karta hai.
- **Containers tumhara type samajhte hain.** Jab type ko apni tulna karna aa jaata hai, to `sort`, `set`, `map`, `priority_queue` (C++) aur `TreeSet`, `TreeMap`, `PriorityQueue` (Java) use number ki tarah le lete hain.

Chhoti class ka object sasta hota hai. C++ me 2 `int` fields wala `Point` sirf 8 bytes ka hai, utna hi jitne 2 alag `int` values.
