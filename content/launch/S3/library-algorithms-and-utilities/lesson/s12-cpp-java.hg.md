**C++:**

- `accumulate(v.begin(), v.end(), 0LL)` se jodo. `0` ke saath total `int` hai aur 2147483647 ke paar overflow hota hai.
- `lower_bound`, `upper_bound`, `min_element` aur `max_element` iterators lautate hain. Index `it - v.begin()` hai; `*it` se pehle `it != v.end()` check karo.
- `unique` ko sorted input chahiye aur ye naya end lautata hai: `v.erase(unique(v.begin(), v.end()), v.end())`.
- `next_permutation` aur `prev_permutation` kisi bhi sort hone layak range par chalte hain, `string` bhi.

**Java:**

- `Arrays.binarySearch` duplicates me koi bhi index deta hai, aur x na ho to `-(insertion) - 1`. "Pehla" ya "ginti" ke liye lower bound likho.
- `Collections.max`, `min`, `frequency`, `reverse` aur `swap` ko objects ki list chahiye; `int[]` ke liye loop likho.
- `next_permutation`, `unique` ya `partial_sum` nahi: har ek lagbhag 10 lines ya kam hai.
- `IntStream.range(0, n)` 0 se n − 1 tak saaf loop hai, par `Integer` par streams har value box karte hain, aur `Arrays.stream(a).sum()` `int` lautata hai.

> **Note:** Java 8 aur 11 par, jo kai judges ab bhi chalate hain, ek bana-banaya test `int[]` par `Arrays.sort` ko O(n²) tak dhakel sakta hai. Pehle shuffle karo, ya `Integer[]` sort karo.
