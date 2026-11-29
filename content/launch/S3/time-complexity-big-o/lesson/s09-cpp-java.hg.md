Big-O har bhasha me same hai. Par code ki kuch akeli lines apne andar loop chhupaye hoti hain, aur ye chhupe kharch C++ aur Java me alag hain. Jo line 1 operation lagti hai, wo O(n) ho sakti hai. Use n ke loop me daalo aur doosra loop dikhe bina O(n²) mil jaata hai.

**C++ ke chhupe kharch:**

| Code | Kharch | Kyun |
|---|---|---|
| `s.substr(i, len)` | O(len) | nayi string banata hai aur `len` characters copy karta hai |
| `void f(vector<int> v)` | har call par O(n) | by value bhejna poora vector copy karta hai; `const vector<int>& v` likho |
| `map` / `set`: insert, find, erase | O(log n) | balanced tree; `unordered_map` average me O(1) hai |
| loop me `s = s + c` | har step O(n) | har baar nayi string banata hai; `s += c` ya `s.push_back(c)` average me O(1) hai |
| `v.erase(v.begin())` | O(n) | baad ka har element 1 jagah left khiskta hai |
| loop condition me `strlen(s)` | har check par O(n) | ye har baar poori string par chalta hai |

**Java ke chhupe kharch:**

| Code | Kharch | Kyun |
|---|---|---|
| loop me `String` par `s += c` | har step O(n), kul O(n²) | `String` badal nahi sakti, to har `+=` use copy karta hai; `StringBuilder` lo |
| `ArrayList` par `list.remove(0)` | O(n) | baad ka har element 1 jagah left khiskta hai; queue ke liye `ArrayDeque` lo |
| `ArrayList<Integer>` | Big-O same, par dheema | **boxing**: har number alag object hai, `int` se kai guna bada; jahan ho sake `int[]` lo |
| `s.substring(i, j)` | O(j − i) | characters ko nayi string me copy karta hai |
| `TreeMap` / `TreeSet` | O(log n) | balanced tree; `HashMap` average me O(1) hai |
| `list.contains(x)` | O(n) | elements ek-ek karke check karta hai |

Recursion ki gehrai ek aur farak hai. Aam judge par C++ program lagbhag 10^5 se 10^6 calls gehra ja sakta hai. Java ka default stack chhota hai, aur gehra recursion kaafi pehle `StackOverflowError` deta hai. Java me ya to recursion ko loop me badlo, ya kaam ko bade stack wale `new Thread(null, task, "main", 1 << 26)` me chalao.

> **Note:** Fast I/O ek constant factor hai, Big-O ka badlav nahi, par 10^6 numbers ke saath ye verdict tay kar sakta hai. C++ me `ios::sync_with_stdio(false); cin.tie(nullptr);` aur Java me `Scanner` ki jagah `BufferedReader` lo.
