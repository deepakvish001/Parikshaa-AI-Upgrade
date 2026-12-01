**C++:**

- Jo use karo uska naam zor se bolo: `auto`, range-for, "average O(1) lookups ke liye `unordered_map`".
- `#include <bits/stdc++.h>` GCC wale OA me theek hai. Interview me asli includes bolkar likho (`<vector>`, `<algorithm>`): wo header standard C++ nahi hai.
- Jab koi bhi number jawab ho sakta hai, to "jawab nahi" ko flag ya `std::optional` se batao, -1 se nahi.
- 2 · 10^9 ke paas ki 2 values ka farq `long long` aur `llabs` maangta hai.

**Java:**

- Dhaancha jaldi likho: `public class Main`, logic ke liye 1 `static` method, `main` sirf input aur output ke liye.
- `int[]` vs `List<Integer>` ka faisla bolkar karo: "`int[]`, kyunki size tay hai aur boxing nahi."
- OA me pehle apne template se apna FastReader paste karo; bade input par `Scanner` bahut dheema ho sakta hai.
- `long` farq par `Math.abs` lagao; `int` me subtraction pehle hi overflow ho jaata hai.
