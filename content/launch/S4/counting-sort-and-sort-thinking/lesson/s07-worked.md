Worked examples 1 to 3 are in the sections on counting sort, on what sorting makes easy, and on pairing. Here they stand side by side with **worked example 4**, which reads its input, so you can try your own data.

| example | question | what it shows |
|---|---|---|
| 1: Bhopal sports day | sort marks; sort students by house | counting sort, plain and stable |
| 2: Pune bus depot | closest arrivals, repeats, distinct, median | 1 sort, then 1 pass for each question |
| 3: Lucknow akhada | pair 6 wrestlers in 2 ways | neighbours and outside-in, checked by a brute force |
| 4: Chennai marathon | finish order and each runner's place | (value, index) pairs in C++, 1 `long` per item in Java |

**Worked example 4.** n runners are numbered 1 to n in input order, and each has a finishing time in minutes. Print the runner numbers in finishing order, with the smaller number first on equal times. Then print each runner's place, in input order. A place is 1 + the number of runners who were strictly faster. So equal times share a place, and the next place is skipped, as in `1 2 2 4`.

The input is n on the first line and the n times on the second. For `212 198 240 198 175 212 230`, the sorted (time, index) pairs are (175, 4), (198, 1), (198, 3), (212, 0), (212, 5), (230, 6) and (240, 2). So the finish order is `5 2 4 1 6 7 3`. Walking the sorted list, k = 0 gets place 1 and k = 1 gets place 2. k = 2 has the same time as k = 1, so it copies place 2, and so on. Each place is written at the runner's own index, so printing the place array from index 0 gives `4 2 7 2 1 4 6`.

The Java program packs each runner into 1 `long`: `(long) t[i] * n + i`. Sorting these numbers sorts by time first, because the time is multiplied by n and the index is less than n. Equal times then go by index. The cast to `long` comes **before** the multiply: `t[i] * n` in `int` overflows for a time of 10^6 and n = 10^4.

Try your own input: all times equal, every time different, or n = 1.
