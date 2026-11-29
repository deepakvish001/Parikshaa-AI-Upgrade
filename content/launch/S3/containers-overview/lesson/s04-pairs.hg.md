Bahut se DSA items 2 ya 3 values hain jo saath rehti hain: edge (u, v), point (x, y), naam ke saath score. Inhe 1 item ki tarah rakho, 2 alag parallel lists me nahi jo aapas me bemel ho sakti hain.

**C++ `pair<A, B>`.** `{3, 4}` ya `make_pair(3, 4)` se banao, `.first` aur `.second` se padho. Pairs ki tulna **lexicographic** hoti hai: pehle `.first` se, aur sirf barabari par `.second` se. To `vector<pair<int, string>>` ko sort karna bina extra code ke pehle score, phir naam se sort karta hai. C++17 se tum ise khol sakte ho: `auto [u, v] = edge;`.

**C++ `tuple<A, B, C>`.** 3 ya zyada values ke liye wahi idea. `get<0>(t)` se padho, ya `auto [lo, hi, sum] = t;` se kholo. 1 function se kai jawab lautane ke liye tuple kaam ka hai. Jab fields ke asli matlab hon, to naamon wala chhota `struct` `get<2>` se behtar padhta hai.

**`emplace_back`.** `edges.emplace_back(1, 3)` 2 arguments se pair ko vector ke andar hi banata hai. `push_back({1, 3})` pehle pair banata hai aur phir use andar move karta hai. Chhote types ke liye speed barabar hai; `emplace_back` bas typing bachata hai.

**Java me standard `Pair` nahi hai.** 3 aam chunaav:

| Chunaav | Udaharan | Achha | Dhyan do |
|---|---|---|---|
| `record` (Java 16+) | `record Edge(int u, int v) {}` | naam, `equals`, `hashCode`, `toString` muft | koi order nahi: comparator likho |
| `int[]` ya `long[]` | `new int[]{u, v}` | chhota, jaldi likhna | naam nahi; `equals` references ki tulna karta hai |
| 2 ints rakhne wala 1 `long` | `((long) u << 32) + v` (u, v ≥ 0 ke liye) | 1 primitive, koi object nahi | galti aasaan; sirf speed ke liye |

**Hal kiya udaharan 2: edges, ek barabari aur 3 jawab.** 4 edges pairs (C++) ya `int[]` (Java) me rakhe jaate hain, aur har node ki degree gini jaati hai. Phir (90, "dev") aur (90, "asha") ki tulna hoti hai: pehli values barabar hain, to "asha" jeetta hai. Aakhir me 1 function min, max aur sum ek saath lautata hai: C++ me `tuple`, Java me `record`.
