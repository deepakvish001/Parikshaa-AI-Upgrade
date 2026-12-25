## Samasya

**Kisi bhi `k` ke liye photo ke har pixel ke aas paas ke zinda pixels ka average kaise nikalein?**

```text
Input   Output
1       2 2
2 2 1   2 2
1 2
3 4
```

`k = 1` par 2 by 2 tasveer ka har square poori tasveer hai, isliye chaaron 10 / 4 ka floor ban jaate hain.

## Samasya samjho

- Square border par kat jaata hai, isliye divisor har pixel ka alag hai.
- Dead pixels kuch nahi jodte aur gine nahi jaate, par unhe value milti hai.

> **Note:** sum aur count ek hi tareeke se nikalo.

## Hal tak pahuncho

### Example 1: chhed bharna

Ek row `6 -1 -1 20` aur `k = 1`. Squares mein `6 -1`, `6 -1 -1`, `-1 -1 20` aur `-1 20` hain. Zinda sums 6, 6, 20, 20 aur har count 1. Result `6 6 20 20`.

**Kyun ye example?** dead pixels bharte hain, aur border par divisor 3 nahi hai.

### Brute force

Har square loop mein jama karo. `k` tasveer jitna ho to har pixel poori tasveer padhta hai, `20000` pixels par kareeb `4 * 10^8` reads.

### Optimal

`table[i][j]` pehli `i` rows aur `j` columns ka sum hai, aage zero row aur column ke saath. Rectangle = bottom-right minus top-right minus bottom-left plus top-left. Chaar index arrays `np.maximum` aur `np.minimum` se banao taaki kuch bahar na jaaye, aur `np.ix_` har corner ka poora grid deta hai. Ek baar values par (dead ko `0` karke), ek baar live mask par. Zero count se bachkar `//` se divide karo, aur `np.where` se `-1` chuno.

## Code likho

Input padho, `soften` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * c) hai aur extra space O(r * c) hai.

Aam galti: fixed divisor lena, ya `-1` ko sum mein aane dena.

**Badi window wala filter matlab prefix table aur chaar corners.**
