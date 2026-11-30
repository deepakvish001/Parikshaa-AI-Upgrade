Java idea ko **interfaces** aur **classes** me baantta hai. `Queue<E>` queue ke operations ka naam rakhta hai; `Deque<E>` dono-siron wale aur stack wale operations jodta hai. Dono ke liye class `ArrayDeque<E>` hai: ek badhta hua circular array, har sire ka operation amortised O(1).

Har operation ke 2 roop hain: ek fail hone par **exception phenkta** hai, doosra `null` lautata hai (add ke liye `false`).

| Kaam | Exception phenkta hai | `null` / `false` lautata hai |
|---|---|---|
| queue: back par jodo | `add(x)` | `offer(x)` |
| queue: front hatao | `remove()` | `poll()` |
| queue: front padho | `element()` | `peek()` |
| stack: top jodo, hatao | `push(x)`, `pop()` | —, `poll()` |
| deque: dono sire | `addFirst`, `removeLast`, ... | `offerFirst`, `pollLast`, ... |

`push` `addFirst` hai aur `pop` `removeFirst`, to stack ka top deque ka **front** hai. C++ ke ulat, `pop()` aur `poll()` value **lautate** hain. Interface type likho: `Deque<Integer> st = new ArrayDeque<>();`, `Queue<Integer> q = new ArrayDeque<>();`.

Baaki kyun nahi? `java.util.Stack` legacy hai: ye `Vector` ko extend karta hai, to har call `synchronized` aur dheemi hai, aur ye index access deta hai. `LinkedList` har element ke liye 1 node object banati hai: zyada memory, cache ka bura use.

> **Note:** `ArrayDeque` `null` nahi leta: `offer(null)` `NullPointerException` phenkta hai, kyunki `poll()` "khaali" kehne ke liye `null` use karta hai.
