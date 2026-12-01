**C++:**

- `vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));` likho aur index 1 se shuru karo. Row 0 aur column 0 0 rehte hain, to kisi query ko kinaaron par `if` nahi chahiye.
- Difference grid ko `(n + 2) × (m + 2)` chahiye, taaki `r2 + 1` aur `c2 + 1` aa jaayein.
- Vector of vectors memory ke bahut se chhote blocks hain. Bade grid par **1 flat array** `vector<long long> g((n + 2) * (m + 2))`, index `i * (m + 2) + j` ke saath, 1 block hai aur chalne me tez hai. Jab `n · m` bada ho to size `size_t` me nikaalo.
- `long long` ke 2001 × 2001 cells lagbhag 32 MB hain. Jab 1 kaafi ho to aise 3 grids mat rakho.

**Java:**

- `long[][] P = new long[n + 1][m + 1];` likho. Java ise 0 se bhar deta hai.
- Bade grids par memory ka dhyaan rakho. 2D array ki har row apna alag object hai. `int[][]` `long[][]` se aadhe bytes leta hai, par bade jod par `int` overflow hota hai. Memory tight ho to sirf input `int[][]` me rakho, jod kabhi nahi.
- `(n + 2) * (m + 2)` size ka flat `long[]` row objects se bachata hai. Jaancho ki size `int` me aa jaaye.
- `BufferedReader` aur `StringTokenizer` se padho, aur `StringBuilder` se print karo.

> **Note:** Query har baar isi kram me likho: bada cell, minus upar, minus left, plus kona. Ek pakki aadat chhoote hue kone ka bug rokti hai.
