## Samasya

**Budget ko poora kharch karo taaki weighted squared miss sabse kam ho, aur batao ki ye sabse kam value budget ke saath kaise badalti hai.**

```text
Input        Output
1            8.000000000 5.000000000
2 18.00      -4.000000000 8.000000000
10.00 6.00
1.00 2.00
1.00 4.00
```

Chaar rupaye kam hain. Dono items paisa chhodte hain jab tak dono mein se kisi se bhi ek aur rupaya lena barabar dukh de: 2·1·2 / 1 = 4 aur 2·4·1 / 2 = 4.

## Samasya samjho

- Item i ka badlaav uske rate ke saath badhta hai aur weight ke saath ghatta hai.
- Paisa kam ho to price negative hai, zyada ho to positive, aur wish theek baithe to 0.
- Yahan 0 se kam amounts chalte hain.

> **Note:** Agar 0 se kam amounts mana hote, to unhe 0 kar dene se budget toot jaata. Wo apne aap mein ek zyada mushkil problem hai.

## Hal tak pahuncho

### Example 1: rice aur oil

Wishes 3 aur 2, rates 1 aur 1, weights 1 aur 3, budget 9. Chaar rupaye bachte hain. c²/w ka sum 1 + 1/3 = 4/3 hai, isliye price 2·4 / (4/3) = 6 hai. Items 6/2 = 3 aur 6/6 = 1 badhte hain. Shikayat 9 + 3 = 12 hai.

**Kyun ye example?** Yahan paisa bachta hai, isliye price 0 se upar hai: aur paisa shikayat ko sirf badhayega.

### Brute force

n + 1 equations likho aur eliminate karo. 25000 items par table ko 5 GB chahiye, aur kaam n ke cube ke saath badhta hai.

### Optimal

Sabse achhe split par ek hi number $\mu$ ke liye $2 w_i (x_i - a_i) = \mu c_i$ hota hai, isliye $x_i = a_i + \mu c_i / (2 w_i)$. Ise budget mein daalo: $\mu = 2 (B - \sum c_i a_i) / \sum (c_i^2 / w_i)$. Shikayat $(B - \sum c_i a_i)^2 / \sum (c_i^2 / w_i)$ ban jaati hai. B mein uska slope phir $\mu$ hi hai, isliye $\mu$ hi price hai.

## Code likho

Input padho, `split_budget` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Price ka sign ya factor 2 kho dena. Jaanch lo: B aur B + 0.01 ke liye solve karo aur dono shikayatein compare karo.

**Multiplier phenkne wala helper nahi hai; wo limit ki price hai.**
