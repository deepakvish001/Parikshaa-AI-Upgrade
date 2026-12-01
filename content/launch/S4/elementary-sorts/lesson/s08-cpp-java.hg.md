**C++:**

- `swap(a[i], a[j])` built in hai (`<utility>` se, jise `<bits/stdc++.h>` include karta hai). Ye `int`, `string`, `struct` aur har us cheez ke liye chalta hai jo move ho sakti hai.
- Parameter ki tarah `vector<int> a` ek **copy** hai: function ke andar ka sort caller ka vector nahi badalta. Caller ka data in place sort karne ke liye `vector<int>& a` pass karo. Hal kiya udaharan 1 jaan-boojhkar copy leta hai, taaki har call nayi shuruaat kare.
- Apne function ka naam `swap` mat rakho: `using namespace std;` likhne par ye `std::swap` se takraata hai.
- Swaps ya shifts ki ginti n(n - 1)/2 tak ja sakti hai. n = 10^5 ke liye ye lagbhag 5 · 10^9 hai, jo `int` me nahi samaata. `long long` use karo.

**Java:**

- Primitives ke liye koi `swap` nahi hai. Use poora likho: `int t = a[i]; a[i] = a[j]; a[j] = t;`.
- Method `static void swap(int x, int y)` kaam nahi kar sakta: Java `int` ko **value se** pass karta hai, to method apni copies swap karta hai aur array nahi badalta. Jo method array leta hai wo kaam karta hai: `static void swap(int[] a, int i, int j)`.
- Array parameter ek reference hai: method ke andar use sort karna caller ka array badal deta hai. Jab original bhi chahiye, `a.clone()` use karo.
- Objects ke liye wahi 3-line swap references hilata hai. `Rec t = a[i]; a[i] = a[j]; a[j] = t;` bade records ke liye bhi sasta hai.
- Swap counts ke liye `long` use karo, C++ wali wajah se hi.

**Dono:** loop bounds dono languages me same hain. Bubble sort me andar wala loop tab tak chalta hai jab tak `j + 1 < n - i`, to `a[j + 1]` hamesha andar hai. Insertion sort me `a[j] > key` se **pehle** `j >= 0` jaancho: `&&` ke saath, pehla test false ho to doosra chhoot jaata hai, to `a[-1]` kabhi nahi padha jaata.

> **Note:** Java me `Arrays.sort(int[])` stable nahi hai aur use hone ki zaroorat bhi nahi: 2 barabar `int` values me fark nahi kiya ja sakta. Stability sirf records ke liye maayne rakhti hai, aur wahan objects par `Arrays.sort` stable hai. Records par selection sort kisi bhi language me stable nahi.
