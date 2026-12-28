## Samasya

**Agle shabd ki probabilities ki table bharo jiska sahara ye poochhta hai ki shabd kitne alag shabdon ke baad aaya.**

```text
Input                         Output
1                             0.51388889 0.50000000
3 3 6 5                       0.43055556 0.50000000
0.5000 1.0000 1.5000 0.5000   0.05555556 0.50000000
0 0 1 0 1 0                   0.80555556 0.50000000
0 1 1 0 1 0                   0.61111111 1.00000000
0 0
0 1
0 2
1 1
2 1
```

Shabd 0 3 baar aaya par sirf ek shabd ke baad, shabd 1 3 baar do shabdon ke baad, isliye andekhi row 2 ke liye shabd 1 behtar guess hai.

## Samasya samjho

- Rows pichhle shabd hain aur columns agle shabd; `H` aur `V` alag ho sakte hain.
- Teeno discounts cell ki apni ginti se chune jaate hain.
- $\lambda_a$ wo sab hai jo row $a$ deti hai, uske pairs ke share mein.

> **Note:** Yahan sahara sirf andekhe pairs ke liye nahi hai: dikhe hue shabdon ko bhi base shares ka hissa milta hai.

## Hal tak pahuncho

### Example 1: gulab jamun

Shabd A 6 baar aaya, hamesha `gulab` ke baad. Shabd B 3 baar aaya, teen doosre shabdon ke baad. Saare discounts 0.5, $e = 0$ aur $V = 2$. Dost: 1 aur 3, isliye base shares 0.25 aur 0.75. `gulab` ke baad $\lambda = 0.5/6$, kareeb 0.083, aur A ko 5.5/6 + 0.083 · 0.25 = 0.9375 milta hai. Andekhe shabd ke baad A ko sirf 0.25 milta hai.

**Kyun ye example?** Seedhi ginti andekhe shabd ke baad A ko 9 mein se 6 deti. Dost ise palat dete hain, aur `gulab` ab bhi A ki ummeed rakhta hai.

### Brute force

Har maange gaye cell ke liye saare pairs dobara padho. 100,000 pairs aur 5,000 cells par ye 500 million steps hain.

### Optimal

Ek count table kaafi hai. 0 se upar wale cells ka har column mein sum dost deta hai. 0 aur teen discounts wala lookup array, 3 par kati ginti se padha jaaye, to batata hai ki har cell kya deta hai. Uske row sums $\lambda$ dete hain. Khaali rows aur bina pairs wala case bhaag karne se pehle alag rakho.

## Code likho

Input padho, `friends_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(M + H * V) hai aur extra space O(H * V) hai.

Aam galti: Counts ke column sums ko dost maan lena. Rows ka sum tab bhi 1 hota hai, isliye kuch toota hua nahi dikhta.

**Anjaan ke baad guess karna ho to dost gino, mulaqaatein nahi.**
