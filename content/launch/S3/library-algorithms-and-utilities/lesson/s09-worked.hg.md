Hal kiye udaharan 1 se 3 searching, helpers aur permutations wale sections me hain. 4th 3 auzaar ek saath lagata hai.

**Hal kiya udaharan 4: 4 jobs ka sabse achha kram.** 4 jobs 3, 1, 4 aur 2 minute leti hain, 1 ke baad ek. Hume finish times ka sabse chhota total chahiye. n = 4 par sirf 4! = 24 kram hain, to hum sab aazmate hain: sort, phir `next_permutation`. Har kram ke liye `partial_sum` finish times deta hai aur `0LL` ke saath `accumulate` unhe jodta hai.

| Kram | Finish times | Total |
|---|---|---|
| 1 2 3 4 | 1 3 6 10 | 20 |
| 3 1 4 2 | 3 4 8 10 | 25 |
| 4 3 2 1 | 4 7 9 10 | 30 |

Sabse achha 20 hai, sabse chhota pehle, to brute force ek greedy niyam ki pushti karta hai. Chhote n par greedy idea ko aise test karna contest ki aam aadat hai.
