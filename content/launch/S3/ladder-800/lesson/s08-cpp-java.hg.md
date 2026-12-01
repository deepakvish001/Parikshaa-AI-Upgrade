Har submit se pehle list dekho. Program poori list maanta hai; dono versions wahi 2 lines chhaapte hain.

**C++:**

- Sums, products aur counts ke liye `long long`; `int` 2147483647 par ruk jaata hai.
- `'\n'`, kabhi `endl` nahi, jo har line flush karta hai.
- Har test reset: containers aur counters `solve()` ke andar declare karo.
- `std::sort` introsort hai: kisi bhi input par O(n log n).

**Java:**

- `FastReader` (`BufferedReader` aur `StringTokenizer`), bade input ke liye kabhi `Scanner` nahi.
- Output `StringBuilder` me banao aur aakhir me ek saath print karo.
- Sums, products aur counts ke liye `long`.
- **`Arrays.sort(int[])` se pehle shuffle.** Primitive arrays quicksort se sort hote hain. Java 8 aur 11 par, jo judges par ab bhi aam hain, ek banaya hua kram ise O(n²) bana sakta hai: 2·10^5 values ke liye lagbhag 4·10^10 steps. Random shuffle us kram ko tod deta hai. `long[]` bhi primitive hai, to use bhi shuffle karo.
- Ya `Integer[]` ya `List<Long>` sort karo: object sorts TimSort use karte hain, hamesha O(n log n), par boxing samay aur memory khaati hai.

> **Note:** Shuffle result kabhi nahi badalta, sirf worst-case samay.
