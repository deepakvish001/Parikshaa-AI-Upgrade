Ek register socho jisme har naya naam apni alphabetical jagah par likha jaata hai, kabhi ant me nahi. Upar se neeche padho to hamesha sorted kram milta hai. Ordered set aise hi kaam karta hai.

| | Sorted array | Ordered: `set` / `TreeSet` | Hash: `unordered_set` / `HashSet` |
|---|---|---|---|
| 1 value insert ya erase | O(n): baaki khisakta hai | O(log n) | O(1) average |
| x dhoondho | O(log n) | O(log n) | O(1) average |
| x se ≥ pehli value | O(log n) | O(log n) | O(n): sab scan karo |
| sorted kram me loop | haan | haan | nahi |

Jab data kabhi nahi badalta, sorted array sabse achha hai: ek baar sort, phir binary search. Jab sawaalon ke beech values aati-jaati hain, har insert O(n) ka hai, aur q badlaav O(n · q) ke. Ordered set dono ko O(log n) rakhta hai.

**Key ko kya chahiye:** bas compare karne ka tareeka, C++ me `<` ya comparator, Java me `compareTo` ya `Comparator`. Hash nahi, to C++ me `pair<int, int>` key waise hi chalti hai.

> **Note:** Container a aur b ko same key tab kehta hai jab koi bhi doosre se chhota nahi. Ye kabhi `==` ya `equals` nahi bulata. Jo comparator object ka sirf ek hissa dekhe, wo un objects ko mila deta hai jinhe tum alag samajhte ho.
