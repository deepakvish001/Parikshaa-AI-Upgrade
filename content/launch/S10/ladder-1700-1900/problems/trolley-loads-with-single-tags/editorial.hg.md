## Samasya

**Bags ko zyada se zyada `K` ke blocks me baanto taaki aasaan bags minus `F` guna blocks sabse bada ho.**

```text
Input         Output
6 3 1         3
1 2 1 3 3 2
```

Blocks [1 2], [1 3], [3 2] me har ek me do alag flights hain, to chhe ke chhe bags ginte hain, aur `6 − 3 = 3`.

## Samasya samjho

- Bag tabhi ginta hai jab uske block me uski flight ek hi baar ho.
- Flight ka doosra bag aate hi block pehle wale ka point kho deta hai.
- `F` `10^9` ho sakta hai, to totals ke liye 64 bits chahiye.

> **Note:** Pehle repeat par trolley kaatna sahi nahi, kyunki repeat wali trolley bhi ek poori trolley ka kharch bacha sakti hai.

## Hal tak pahuncho

### Example 1: do flights ke chaar bags

Bags 1, 1, 2, 2 aur `K = 4`, `F = 1`. Ek trolley 0 point deti hai aur 1 kharch hota hai. Blocks [1], [1 2], [2] 4 points dete hain aur kharch 3, to 1. DP aakhri wala leta hai.

**Kyun ye example?** Block badhne par uska score gir sakta hai, to bas sabse lamba block nahi le sakte.

### Brute force

`dp[i] = max dp[j] + easy(j+1..i) − F`, aakhri `K` values `j` par, `j` left chalte hue ginti karo. Kharch `n · K`, yaani 450 million tak.

### Optimal

Har `j` ke liye `dp[j] + easy(j+1..i)` rakho. Flight `c` ka bag `i` aaye to `p` aur `pp` `c` ki pichhli do positions hain, ya 0. `j` `p` se `i−1` tak ho to block me `c` ka koi aur bag nahi, to 1 jodo. `j` `pp` se `p−1` tak ho to block me theek ek tha, jo ab aasaan nahi, to 1 ghatao. Baaki blocks nahi badalte. Range add aur range max wala segment tree ye karta hai, aur `dp[i]` `j` in `[i−K, i−1]` ka maximum minus `F` hai.

## Code likho

Input padho, `bestScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trolley-loads-with-single-tags-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: wo range bhool jaana jiska point ghatta hai.

**Naya item block scores sirf un ranges par badalta hai jo uski apni pehli positions se banti hain.**
