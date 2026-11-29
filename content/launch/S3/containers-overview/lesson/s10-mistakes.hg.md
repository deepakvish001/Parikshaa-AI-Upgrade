**"`push_back` hamesha O(1) hai."** Ye **amortised** O(1) hai. Block bharne wala push saare n items copy karta hai. Bahut se pushes par average O(1) hai, par 1 push dheema ho sakta hai.

**"`reserve(n)` n items banata hai jin par main likh sakta hoon."** Ye bas jagah banata hai; size 0 rehta hai, to `reserve` ke baad `v[3] = 7` undefined behaviour hai. n asli items ke liye `vector<int> v(n)` ya `resize(n)` lo, ya `reserve` karke phir `push_back`.

**"`vector` ke aage insert sasta hai, bas 1 item hai."** Baaki har item 1 slot khiskta hai: O(n). Ise q baar karna O(q²) hai. `deque` lo, ya peeche push karke aakhir me ek baar reverse karo.

**"Dhyan se karun to for-each ke andar items hata sakta hoon."** Java me aksar ConcurrentModificationException aata hai; C++ me ye undefined behaviour hai. `it.remove()` / `it = v.erase(it)`, ya `removeIf` / `remove_if` lo.

**"`int[]` `HashSet` me key ki tarah chalta hai."** Ye reference se tulna karta hai, to same numbers wale 2 arrays 2 alag keys hain. `record` lo, ya dono values pack karne wala `long`.
