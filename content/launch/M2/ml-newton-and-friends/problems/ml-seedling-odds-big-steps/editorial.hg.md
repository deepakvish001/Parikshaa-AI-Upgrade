## Samasya

**Us program ko theek karo jo haan-ya-na wale model ko fit karta hai, har baar fit kiye katore ke sabse neeche wale point par kood kar.**

```text
Input     Output
1         0.400000000
1 1 1 1   0.693147181 0.593015252
1
1
```

Slope -0.5 hai aur bend 0.25 + 1 = 1.25, isliye chhalaang 0.4 hai. Toota program bend 0.5 leta hai aur 1 par koodta hai.

## Samasya samjho

- `lam` teen jagah aata hai: loss mein, slopes mein aur bends mein.
- Losses mein shuruaat bhi hai, isliye losses chhalaangon se ek zyada hain.
- Poori chhalaang loss badha bhi sakti hai; yahan wo phir bhi lagayi jaati hai.

> **Note:** Bends ki table ke diagonal par ek positive number judta hai, isliye wo hamesha solve ho sakti hai, ek row aur pachaas columns ke saath bhi.

## Hal tak pahuncho

### Example 1: do rows aur ek weight

Rows 2 aur -1, labels 1 aur 0, lam 0.75. 0 par dono chances 0.5 hain. Slope hai 2 guna -0.5 plus -1 guna 0.5, yaani -1.5. Bend hai 0.25 guna 4 plus 0.25 guna 1 plus 0.75, yaani 2. Chhalaang 0.75 hai.

**Kyun ye example?** Har number haath se jaancha ja sakta hai, aur lam chhodne ya bend mein p lene se jawab badal jaata hai.

### Brute force

Python mein slopes aur bends row by row jodo. 2,000 rows, 50 columns aur 12 chhalaangon mein ye 6 crore chhote jod hain, bahut seconds.

### Optimal

Score ke saath p ka slope p(1 - p) hai, isliye rows ko usse tolo, ek baar X transpose se multiply karo aur diagonal par `lam` jodo. Inverse banane ki jagah system solve karo: wo sasta hai aur rounding kam hoti hai. Loss scores se `logaddexp` ke saath lo, jo tab bhi sahi rehta hai jab chance 0 ya 1 par round ho jaaye.

## Code likho

Input padho, `fit_odds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · (n d^2 + d^3)) hai aur extra space O(n d + d^2) hai.

Aam galti: Pehli galti theek karke ruk jaana. Tab ek row wale cases sahi dikhte hain, par chaude ya door wale cases phir bhi fail hote hain.

**Penalty bhi loss ko modti hai, isliye wo bends ki table mein bhi aati hai.**
