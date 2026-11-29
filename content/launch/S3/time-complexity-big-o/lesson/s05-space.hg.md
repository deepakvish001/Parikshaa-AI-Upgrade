Time akeli seema nahi hai. Judge **memory limit** bhi deta hai, aksar 256 MB. **Space complexity** us extra memory ka Big-O hai jo n badhne par tumhara code leta hai.

"Extra" asli shabd hai. Input khud aam taur par **nahi gina jaata**: har solution ko use store karna hi padta hai. Hum wo ginte hain jo tum uske upar jodte ho: naye arrays, maps, strings, aur recursion stack.

- Loop se array jodne me 2 variables lagte hain, n jo bhi ho: **O(1) extra space**.
- Array ki copy, ya prefix-sum array, **O(n)** leta hai.
- Table `dp[n][n]` **O(n²)** leti hai. n = 10^4 par ye 10^8 numbers hain: `int` me 400 MB (har ek 4 bytes), `long long` ya `long` me 800 MB (har ek 8 bytes). Bahut zyada.

**Recursion bhi memory leta hai.** Har call jo abhi khatam nahi hui, stack par apna frame rakhti hai: uske parameters, local variables aur kahan lautna hai. To recursive function ki extra space kam se kam uski **sabse gehri calls ki chain** hai. Hal kiye udaharan 5 ka subset recursion 2^(n + 1) − 1 calls karta hai, par ek saath zyada se zyada n + 1 khuli hoti hain, to ye O(2^n) time aur sirf O(n) space leta hai. Doosri taraf, 10^6 calls gehra recursion crash ho sakta hai, chahe kaam bahut kam kare.

Yaad rakhne layak size:

| Kya | Memory |
|---|---|
| 10^6 `int` | 4 MB |
| 10^6 `long long` / `long` | 8 MB |
| 10^7 `int` | 40 MB |
| 10^8 `int` | 400 MB (256 MB ke liye bahut zyada) |

> **Note:** Time aur space aksar ek doosre ke badle milte hain. Zyada store karna (prefix-sum array, jawabon ki table) ek O(n) step ko O(1) bana sakta hai. Sawaal hamesha ye hai ki extra memory phir bhi aati hai ya nahi.
