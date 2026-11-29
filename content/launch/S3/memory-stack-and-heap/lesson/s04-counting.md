Counting memory is one multiplication: **bytes = number of values × bytes per value**.

| Type | Bytes |
|---|---|
| `char`, `bool` (C++); `byte`, `boolean` in an array (Java) | 1 |
| `char` (Java) | 2 |
| `int` | 4 |
| `long long` (C++), `long` (Java), `double` | 8 |

Here **1 MB = 10^6 bytes**. Judges usually mean 2^20 = 1048576 bytes, a little more, so the estimate is on the safe side.

- **n `int` = 4n bytes:** 10^6 `int` is 4 MB, 10^7 is 40 MB.
- **n `long long` = 8n bytes:** 10^6 of them is 8 MB. `int` to `long long` doubles an array.
- **A grid multiplies:** 10^4 × 10^4 = 10^8 cells, 400 MB as `int`, far over 256 MB. 5000 × 5000 is 100 MB as `int`, 200 MB as `long long`.

This is the **space complexity** of the Big-O lesson, turned into a number. Keep a margin: the judge also counts the program, the stored input and the containers' own overhead (a `vector<vector<int>>` pays about 24 extra bytes per row). Worked example 1 prints the sizes and does these sums.
