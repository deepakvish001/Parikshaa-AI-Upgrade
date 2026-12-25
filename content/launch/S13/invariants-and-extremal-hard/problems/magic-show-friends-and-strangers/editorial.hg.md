## Samasya

**Theek `k` members ke groups ke andar ke saare pairs toggle karo, aur batao kam se kam kitne dost pairs bach sakte hain.**

```text
Input   Output
2       1
5 3 4   0
1 2
2 3
3 4
4 5
6 4 2
1 2
3 4
```

`k = 3` me members 1 aur 5 ke doston ki ginti odd rehti hai, to ek pair bachna hi hai. `k = 4` me sirf 2 pairs ki parity bachti hai, to 0 rehte hain.

## Samasya samjho

- Stage ka member ek trick me `k - 1` rishte badalta hai.
- Ek trick kul `k(k - 1) / 2` pairs badalti hai.
- Even badlaav parity ko bachata hai.

> **Note:** `k ≤ n - 2` zaroori hai. Kam khaali members hon to aur cheezein bhi bachti hain.

## Hal tak pahuncho

### Example 1: k = 5 me ek triangle

7 members lo, `k = 5` aur dost 1-2, 2-3, 1-3. Kisi ke doston ki ginti odd nahi, to members ke hisaab se 0 pairs chal jaate. Par 3 pairs kul odd hain, aur har trick 10 pairs badalti hai. Total odd hi rehta hai. Ek ya do pairs hamesha odd members banate hain, to jawab 3 hai.

**Kyun ye example?** Yahi ek jagah hai jahan dono bachi hui baatein takraati hain.

### Brute force

Tricks se milne wali har dost list dekho. 8 members me ye 268 million ho sakti hain.

### Optimal

Chhote runs se andaza lagta hai, aur linear algebra saabit karta hai: in do parities ke siwa kuch nahi bachta. `k mod 4 = 2` me jawab 0 hai. 0 me `m mod 2` hai. 3 me odd members ko jodo, unka aadha. 1 me bhi yahi aadha lo. Agar uski parity `m` se alag hai, to ek pair ko teesre member se guzaaro, jisse 1 badhta hai. Koi odd member na ho to triangle chahiye: 3.

## Code likho

Input padho, `fewestPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:magic-show-friends-and-strange-run]]

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: saare odd `k` ko ek jaisa maan lena.

**Gino ki ek move kitna badalta hai; har even ginti ek bachi hui parity hai.**
