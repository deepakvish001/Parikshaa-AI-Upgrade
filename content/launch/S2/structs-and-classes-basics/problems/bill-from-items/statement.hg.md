Tumhe ek bill ki `n` lines milti hain. Har line ek item hai: **naam**, ek unit ka **price**, aur **quantity** `qty`. Ek line ka cost `price · qty` hai, aur bill ka total saari line costs ka sum hai.

**Bill ka total print karo. Phir us item ka naam print karo jiski line cost sabse badi hai.**

Agar do ya zyada lines ki sabse badi line cost barabar ho, to jo bill me **pehle** aati hai use print karo.

Ek line ki cost `10^9 · 1000 = 10^12` tak ho sakti hai, isliye line costs aur total ke liye 64-bit numbers (`long long` C++ me, `long` Java me) lo.

Har line ko ek record ki tarah rakho: C++ me `struct Item`, Java me `static class Item`. Phir do functions likho:

- `billTotal(bill)` items ki list leta hai aur total lautata hai;
- `biggestLineIndex(bill)` items ki list leta hai aur sabse badi cost wali line ka **index** lautata hai.

Starter code input pehle se padh leta hai aur dono jawab print karta hai.
