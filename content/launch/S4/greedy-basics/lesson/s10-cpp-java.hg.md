Greedy dono languages me same hai. Usse pehle ka sort wo jagah hai jahan 2 alag hoti hain.

| zaroorat | C++ | Java |
|---|---|---|
| pairs ki list | `vector<array<int, 2>>`, memory me flat aur tez | `int[][]`, chhote arrays ka array |
| end se sort | `sort(v.begin(), v.end(), [](auto& a, auto& b) { return a[1] < b[1]; })` | `Arrays.sort(v, (x, y) -> Integer.compare(x[1], y[1]))` |
| ties par stable? | `sort` nahi; `stable_sort` haan | objects (`int[][]`, `Integer[]`) ka sort stable hai |
| key se indexes sort | `iota`, phir `key[a]` padhne wale lambda ke saath `sort` | `Integer[] idx`, phir `Arrays.sort(idx, ...)` |
| jod jo 2^31 − 1 ke paar ja sake | `long long` | `long` |

**C++: comparator strict hona chahiye.** `a[1] < b[1]` likho, kabhi `a[1] <= b[1]` nahi. `sort` ko "less than" chahiye; `<=` ke saath ye undefined behaviour hai aur bahut saare barabar ends wale inputs par crash kar sakta hai ya vector ke bahar padh sakta hai. Lambda ke parameters me `auto&` ko C++14 ya baad ka chahiye; purane standard me `const array<int, 2>& a` likho.

**C++: tie-break muft nahi.** `sort` same end wali 2 talks ko kisi bhi order me rakh sakta hai. Activity selection ki ginti ko isse fark nahi padta, par agar tum chuni gayi talks print karo aur problem ek fixed tie rule maange, to use comparator me daalo: `a[1] != b[1] ? a[1] < b[1] : a[0] < b[0]`, ya indexes sort karo aur index ko aakhri me compare karo, jaise hal kiya udaharan 3 karta hai. `vector<pair<int, int>>` bina kisi lambda ke pehle first aur phir second se sort hota hai, to `{end, start}` store karna ek aur tareeka hai.

**Java: `int[][]` object sort hai.** `int[]` par `Arrays.sort` numbers ko wahin aur tezi se sort karta hai. `int[][]` par har row ek object hai, to ye har comparison par comparator call ke saath ek stable merge-based sort use karta hai: sahi, thoda dheema, aur 2 · 10^5 rows ke liye theek. Kyunki ye stable hai, barabar ends wali rows apna input order rakhti hain, jo tumhe muft me ek tie rule deta hai.

**Java: `Integer.compare`, subtraction nahi.** `(x, y) -> x[1] - y[1]` chhota dikhta hai, par agar values badi ya negative ho sakti hain, to difference `int` ko overflow karta hai aur sort chupchaap galat ho jaata hai. `Integer.compare` aur `Long.compare` hamesha safe hain.

**Dono: tez padho.** Greedy problems me aksar n 2 · 10^5 tak hota hai. C++ me `ios::sync_with_stdio(false); cin.tie(nullptr);` use karo, aur Java me `BufferedReader`, jaise practice problems ke starters karte hain.
