## Samasya

**Loop ko theek karo taaki chhoti plates par jode gaye slopes wahi step dein jo group ki saari rows ek saath detin.**

```text
Input           Output
1               0.400000
4 1 2 2 1 0.1
0
3 1
1 1
1 1
1 1
1 5
```

Chaaron rows ka mean miss -2 hai, isliye slope -4 hai aur `w` 0.4 banta hai. Plates ke means -1 aur -5 hain, aur unka mean -3 galat 0.6 deta hai.

## Samasya samjho

- `mean_slope` apni plate ki rows se pehle hi divide kar deta hai.
- Group `group` plates ke baad ya epoch ke saath khatam hota hai.
- Memory mein rakha kuch bhi ek epoch se agle mein nahi jaana chahiye.

> **Note:** Fault do hain, aur poore groups mein barabar plates dono ko chhupa deti hain. Isliye pehle chaar runs ekdum sahi lage.

## Hal tak pahuncho

### Example 1: 2 aur 1 rows ki plates

Teen rows ke slopes 6, 2 aur 10 hain. Plates ke means 4 aur 10 hain. Unka mean 7 hai, par teen rows ka mean 18 / 3 = 6 hai. Sum se: 2 guna 4 yaani 8, plus 1 guna 10, kul 18, 3 rows par: 6.

**Kyun ye example?** Chhoti plate ki ek row do rows ke barabar gini gayi, bas yahi galti thi.

### Brute force

Har group ki rows jodo aur bade batch ka step lo. Milane ke liye ye sahi jawab hai, par ise wahi memory chahiye jo hamare paas nahi hai.

### Optimal

Plate ke mean slope ko uski rows se guna karo, isse rows par sum wapas mil jaata hai. Sums jodo aur rows gino. Jab group bhar jaaye, ya plate epoch ki aakhri ho, to sum ko ginti se divide karo, step lo, aur dono ko wapas 0 karo.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(epochs * n * d) hai aur extra space O(d) beside the plate hai.

Aam galti: Rows ka hisaab theek karke bachi hui plates ko bhool jaana. Phir unke purane slopes agle epoch ke pehle group mein mil jaate hain.

**Means nahi, sums jodo, aur jitna sach mein joda hai usi se ek baar divide karo.**
