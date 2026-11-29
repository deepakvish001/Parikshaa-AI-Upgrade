Memory ginna ek guna hai: **bytes = values ki ginti × har value ke bytes**.

| Type | Har value ke bytes |
|---|---|
| `char`, `bool` (C++); array me `byte`, `boolean` (Java) | 1 |
| `char` (Java) | 2 |
| `int` (dono) | 4 |
| `long long` (C++), `long` (Java), `double` (dono) | 8 |

Is lesson me **1 MB = 10^6 bytes**. Judges aam taur par 2^20 = 1048576 bytes maante hain, thoda zyada, to hamara andaaza safe taraf rehta hai. Ab yaad rakhne wale size:

- **n `int` = 4n bytes.** 10^6 `int` 4 MB hai; 10^7 `int` 40 MB.
- **n `long long` = 8n bytes.** Unke 10^6 matlab 8 MB. Bade array ko `int` se `long long` karna use double kar deta hai.
- **Grid guna karta hai.** 10^4 × 10^4 = 10^8 cells; `int` me ye 400 MB hai, 256 MB se bahut upar. 5000 × 5000 = 2.5 · 10^7 cells `int` me 100 MB hai aur `long long` me 200 MB.

Ye Big-O lesson wali **space complexity** hai, number me badli hui. n = 10^6 ke saath O(n) kuch MB hai aur hamesha theek. n = 10^4 ke saath O(n²) memory theek nahi.

Margin rakho. Judge program ko bhi ginta hai, tumhara store kiya input bhi, aur containers ka apna overhead bhi, to limit se kaafi neeche rehne ka plan banao. Misaal ke liye, bahut saari chhoti rows wala `vector<vector<int>>` har row ke lagbhag 24 extra bytes deta hai.

Hal kiya udaharan 1 size print karta hai aur ye hisaab tumhare liye karta hai.
