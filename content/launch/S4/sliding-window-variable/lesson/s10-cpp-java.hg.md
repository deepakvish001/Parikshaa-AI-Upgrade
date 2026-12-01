**C++:**

- Characters ke liye `int cnt[128] = {0};` aur `cnt[(int)s[r]]` har ASCII character cover karta hai. Ye kisi bhi map se tez hai.
- Badi values ke liye, jaise 10^9 tak ki ids, `unordered_map<int, int>` use karo. Distinct values ginne ke liye count 0 par key erase karo: `if (--m[x] == 0) m.erase(x);`.
- Bound ko us `while` me rakho jo `l` chalata hai. `while (sum > S)` aur positive values ke saath khaali window ka sum 0 hai, to loop khud ruk jaata hai. Warna bound likh do: `while (l <= r && sum >= S)`, jaise Worked example 4 me.
- Sums aur counts `long long` me.

**Java:**

- `int[] cnt = new int[128];` ke saath `cnt[s.charAt(r)]++` `HashMap<Character, Integer>` se tez hai, jo har char aur har count ko box karta hai.
- Map ke saath `m.merge(c, 1, Integer::sum)` 1 jodta hai, aur `m.merge(c, -1, Integer::sum)` 1 ghataata hai. Key value 0 ke saath bani rehti hai. Ye theek hai agar tum kabhi `m.size()` use nahi karte.
- Usi call me 0 par key hataane ke liye null lautao: `m.merge(c, -1, (x, y) -> x + y == 0 ? null : x + y)`.
- Sums aur counts ke liye `long`. `int` chupchaap overflow hota hai.

> **Note:** Window ki lambai `r - l + 1` hai, `r - l` nahi. Ise 1 item wali window par jaancho.
