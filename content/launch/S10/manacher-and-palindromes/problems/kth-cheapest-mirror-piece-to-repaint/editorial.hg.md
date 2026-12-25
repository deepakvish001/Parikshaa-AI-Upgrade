## Samasya

**Word ke saare mirror pieces ke prices me se k-wan sabse chhota price batao.**

```text
Input                                                 Output
abaa                                                  5
2 5 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
5
```

`a` ka 2 aur `b` ka 5 ho to six pieces ke prices 2, 5, 2, 2, 9 aur 4 hain. Sort karne par 5th wala 5 hai, yaani akele `b` ka price.

## Samasya samjho

- Piece jitni jagah aata hai utni baar gina jaata hai.
- Price me piece ka har letter judta hai, repeat wale bhi.
- `-1` ka matlab list `k` se chhoti hai.

> **Note:** Ek hi letter wale word me billion se zyada mirror pieces hote hain, to list ban hi nahi sakti.

## Hal tak pahuncho

### Example 1: ek chhota palindrome word

`cac` lo, `c` ka 3 aur `a` ka 1. Pieces `c`, `a`, `c` aur `cac` hain, prices 3, 1, 3 aur 7. 3 tak kitne hain? Three. To 2nd aur 3rd price dono 3 hain.

**Kyun ye example?** Limit tak ke pieces ki ginti barabar prices par ek saath kood jaati hai, isliye hum k tak pahunchne wala pehla limit dhoondte hain.

### Brute force

Har block test karo, mirror wale rakho aur prices sort karo. 50000 letters ke liye ye kaam aur memory dono bahut zyada hain.

### Optimal

Maan lo `f(X)` un mirror pieces ki ginti hai jinka price `X` tak hai. Ye `X` ke saath sirf badhta hai, to jawab sabse chhota `X` hai jahan `f(X) ≥ k`. Ek center ke saare pieces ek doosre ke andar hain aur prices positive hain, to saste wale chhote wale hain. Mirror trick har center ka sabse lamba piece deta hai. Letter `c - e` se `e` tak ka price `pre[e] - pre[c - e]` hai, aur palindrome ke andar `pre[c - e] + pre[e]` ek constant `M` hai. To price `X` tak tabhi hai jab `pre[e] ≤ (X + M) / 2`, jo ek binary search se milta hai.

## Code likho

Input padho, `kthCheapest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-cheapest-mirror-piece-to-r-run]]

Time complexity O(n log n log S), S is the price of the whole word hai aur extra space O(n) hai.

Aam galti: barabar prices ko ek baar ginna, ya k se zyada pieces wala pehla limit lautana.

**Jab list banana namumkin ho, to value par search karo aur gino.**
