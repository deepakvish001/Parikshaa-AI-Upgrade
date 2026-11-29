Memory ginna ek guna hai: **bytes = values ki ginti × har value ke bytes**.

| Type | Bytes |
|---|---|
| `char`, `bool` (C++); array me `byte`, `boolean` (Java) | 1 |
| `char` (Java) | 2 |
| `int` | 4 |
| `long long` (C++), `long` (Java), `double` | 8 |

Yahan **1 MB = 10^6 bytes**. Judges aam taur par 2^20 = 1048576 bytes maante hain, thoda zyada, to andaaza safe taraf rehta hai.

- **n `int` = 4n bytes:** 10^6 `int` 4 MB hai, 10^7 40 MB.
- **n `long long` = 8n bytes:** unke 10^6 matlab 8 MB. `int` se `long long` karna array ko double karta hai.
- **Grid guna karta hai:** 10^4 × 10^4 = 10^8 cells, `int` me 400 MB, 256 MB se bahut upar. 5000 × 5000 `int` me 100 MB hai, `long long` me 200 MB.

Ye Big-O lesson wali **space complexity** hai, number me badli hui. Margin rakho: judge program, store kiya input aur containers ka apna overhead bhi ginta hai (`vector<vector<int>>` har row ke lagbhag 24 extra bytes deta hai). Hal kiya udaharan 1 size print karta hai aur ye hisaab karta hai.
