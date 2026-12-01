**C++:**

- `vector<int> cnt(K, 0)` count array banata hai. Lagbhag 10^7 tak ke K ke liye ye theek hai: 40 MB `int`. `main` ke andar local `int cnt[10000000];` stack overflow kar sakta hai, to `vector` ya global array use karo.
- `pair<int,int>` pehle `first` se, phir `second` se compare hota hai. To `vector<pair<int,int>>` par `sort` barabari ko muft me chhote index se tod deta hai, aur `for (auto [v, i] : p)` dono hisse padhta hai.
- `sort` stable nahi hai. Par index doosra hissa ho to har pair alag hai, to order waise bhi tay hai. Records ko chhoti key se sort karke barabar wale input order me rakhne ke liye `stable_sort` ya stable counting sort use karo.
- 2 · 10^5 items par 10^9 tak ki values ka jod 2^31 - 1 ke paar jaata hai. Totals ke liye `long long` use karo.

**Java:**

- `new int[K]` pehle se 0 se bhara hota hai.
- `Arrays.sort(int[])` aur `Arrays.sort(long[])` tez primitive sorts hain. `Integer[]` ya `int[][]` ko comparator se sort karna bhi chalta hai, par wo objects se guzarta hai, to dheema hai; lagbhag 10^6 ke n par farq dikhta hai.
- Objects par `Arrays.sort` stable hai. Primitives par stability se farq nahi pad sakta: 2 barabar `int` values ko alag pehchana nahi ja sakta.
- `long` trick: `(long) v * n + i` 1 primitive sort me pehle value, phir index se sort karta hai. Cast pehle rakho, aur ise sirf 0 ya zyada wali values ke liye use karo; negative values ko pehle minimum se shift karo.
- Bada output `StringBuilder` me banao aur ek baar print karo.

**Dono:** count array ka size values ki **range** hai, n nahi. L se R tak ki values ko R - L + 1 cells aur index `v - L` chahiye.

> **Note:** Counting sort ko values distinct nahi chahiye, aur wo unhe compare nahi karta, to comparator kabhi beech me nahi aata. Agar key ek character hai, to `c - 'a'` 0 se 25 tak ka index deta hai.
