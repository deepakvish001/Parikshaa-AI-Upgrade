Counting memory is one multiplication: **bytes = number of values × bytes per value**.

| Type | Bytes |
|---|---|
| `char`, `bool` (C++); `byte`, `boolean` in an array (Java) | 1 |
| `char` (Java) | 2 |
| `int` | 4 |
| `long long` (C++), `long` (Java), `double` | 8 |

**1 MB = 2^20 = 1048576 bytes**, the way judges count. Dividing by 10^6 is a quick mental estimate, but it comes out about 5% too high in MB, so use 1048576 when the answer is close to the limit.

- **n `int` = 4n bytes:** 10^6 `int` is about 3.8 MB, 10^7 about 38 MB.
- **n `long long` = 8n bytes:** 10^6 of them is about 7.6 MB. `int` to `long long` doubles an array.
- **A grid multiplies:** 10^4 × 10^4 = 10^8 cells, about 382 MB as `int`, far over 256 MB. 5000 × 5000 is about 96 MB as `int`, 191 MB as `long long`.

This is the **space complexity** of the Big-O lesson, turned into a number. Keep a margin: the judge also counts the program, the stored input and the containers' own overhead (a `vector<vector<int>>` pays about 24 extra bytes per row). Worked example 1 prints the sizes and does these sums.
