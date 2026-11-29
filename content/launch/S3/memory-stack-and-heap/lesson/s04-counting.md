Counting memory is one multiplication: **bytes = number of values × bytes per value**.

| Type | Bytes per value |
|---|---|
| `char`, `bool` (C++); `byte`, `boolean` in an array (Java) | 1 |
| `char` (Java) | 2 |
| `int` (both) | 4 |
| `long long` (C++), `long` (Java), `double` (both) | 8 |

In this lesson **1 MB = 10^6 bytes**. Judges usually mean 2^20 = 1048576 bytes, a little more, so our estimate is on the safe side. Now the sizes to remember:

- **n `int` = 4n bytes.** 10^6 `int` is 4 MB; 10^7 `int` is 40 MB.
- **n `long long` = 8n bytes.** 10^6 of them is 8 MB. Switching a big array from `int` to `long long` doubles it.
- **A grid multiplies.** 10^4 × 10^4 = 10^8 cells; as `int` that is 400 MB, far over 256 MB. 5000 × 5000 = 2.5 · 10^7 cells is 100 MB as `int` and 200 MB as `long long`.

This is the **space complexity** from the Big-O lesson, turned into a number. O(n) with n = 10^6 is a few MB and always fine. O(n²) memory with n = 10^4 is not.

Keep a margin. The judge also counts the program itself, the input you store, and the containers' own overhead, so plan to stay well under the limit. A `vector<vector<int>>` with many small rows, for example, pays about 24 extra bytes per row.

Worked example 1 prints the sizes and does these sums for you.
