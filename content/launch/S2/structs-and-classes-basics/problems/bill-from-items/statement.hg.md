Gupta Traders purane bazaar ki ek wholesale dukaan hai. Wahan dukandaar aur builders thok me khareedte hain, isliye ek bill bahut bada ho sakta hai. Bill ki har line ek item hai jisme ek **naam**, ek unit ki **price**, aur **quantity** `qty` hai.

Ek line ki cost `price · qty` hai. Bill ka total saari line costs ka jod hai.

Tumhe ek bill ki `n` lines milti hain. Har line ek record hai jisme teen fields hain: name, price aur qty.

**Bill ka total print karo. Phir us item ka naam print karo jiski line cost sabse badi hai.**

Agar do ya zyada lines ki sabse badi line cost barabar ho, to jo bill me **pehle** aati hai use print karo.

Ek line ki cost `10^9 · 1000 = 10^12` tak ho sakti hai, isliye line costs aur total ke liye 64-bit numbers (`long long` C++ me, `long` Java me) lo.

Har line ko ek record ki tarah rakho: C++ me `struct Item`, Java me `static class Item`. Phir do functions likho:

- `billTotal(bill)` items ki list leta hai aur total lautata hai;
- `biggestLineIndex(bill)` items ki list leta hai aur sabse badi cost wali line ka **index** lautata hai.

Starter code input pehle se padh leta hai aur dono jawab print karta hai.
