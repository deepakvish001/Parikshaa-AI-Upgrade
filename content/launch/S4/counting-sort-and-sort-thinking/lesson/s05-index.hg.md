Sorting values ko hilati hai, aur bhool jaati hai ki wo kahan thi. Jab jawab ek value ho to ye theek hai: median, sabse chhota gap, repeats ki ginti. Jab jawab **positions** ke baare me ho to ye galat hai: "kaunsa runner jeeta", "3 sabse halke parcels ki positions print karo", "har student ki rank, input order me".

Upaay: sort se pehle har value ko uske index se chipka do.

- **C++:** `vector<pair<int,int>> p(n)` jisme `p[i] = {a[i], i}`, phir `sort(p.begin(), p.end())`. Pairs pehle `first` se, phir `second` se compare hote hain, to barabar values chhote index ke hisaab se nikalti hain. Sort ke baad `p[k].second` batata hai ki k-th smallest kahan se aaya.
- **Java**, 3 aam tareeke:
  - `int[][] p` jisme `p[i] = new int[]{a[i], i}`, jise `Arrays.sort(p, (x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]))` sort karta hai.
  - Har item ke liye 1 `long`: `key[i] = (long) a[i] * n + i`. Phir `Arrays.sort(key)` tez primitive sort se pehle value aur phir index ke hisaab se sort karta hai. Value waapas `key[k] / n` se padho aur index `key[k] % n` se. Iske liye values 0 ya zyada honi chahiye.
  - `Integer[] idx` jise `Arrays.sort(idx, (x, y) -> Integer.compare(a[x], a[y]))` sort karta hai. Ye chhota hai, par boxing ise baaki 2 se kuch guna dheema bana deti hai.

**Waapas input order me.** Maano tum har sorted item ke liye kuch nikaalte ho, jaise uski place. Use ek array me index `p[k].second` par likho. Phir us array ko index 0 se print karo, aur tum waapas input order me ho.

**Kab sorting jawab bigaad deti hai.** Poochho: kya jawab input ke order par nirbhar hai?

| sawaal | sort karein? |
|---|---|
| 2 sabse kareebi values, median, kitne distinct | haan: order se farq nahi padta |
| kaunsa runner sabse tez tha, k sabse chhoton ki positions | haan, (value, index) pairs ke saath |
| **contiguous** subarray ka sabse bada sum | nahi: sorting "contiguous" ko tod deti hai |
| baayen se daayen padhte hue pehli value jo repeat ho | nahi: "pehli" order ki baat hai; hash set use karo |
| har din ke liye agla zyada garam din | nahi: "agla" order ki baat hai |
| kitne pairs i < j me a[i] > a[j] hai | nahi: sort ke baad jawab hamesha 0 hai |

Hal kiya udaharan 4, iske baad wale section ke baad, ek marathon ke liye (time, index) pairs ko C++ aur Java me sort karta hai.
