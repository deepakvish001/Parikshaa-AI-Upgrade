## Samasya

**Batao ki kitne steps ke baad gradient descent pass se door nikalta hai, aur kis axis par.**

```text
Input      Output
3          7 1
2 0.5 1    -1 -1
1 -2       5 0
0.9 0.01
1 0.5 1
3
0.7
2 0.5 10
6 -1
0.5 0.5
```

Case 1 ki girti axis apne 0.01 ko har step par double karti hai, isliye 0.64 abhi andar hai aur 7 steps ke baad 1.28 bahar.

## Samasya samjho

- Har axis apne aap chalti hai, isliye har axis ki ek ginti hai aur sabse chhoti jeetti hai.
- 0 par khadi axis 0 par hi rehti hai, girti zameen par bhi.
- Chadhti axis bhi chaal ko bahar le ja sakti hai, jab step uske liye zyada lamba ho.

> **Note:** Isi wajah se sapaat loss ye saabit nahi karta ki training khatam ho gayi. Giravat ki shuruaat lakhon sapaat steps ke peeche chhupi ho sakti hai.

## Hal tak pahuncho

### Example 1: ek axis, s = 0.5, h = -1, start 0.2, baad 1

Factor 1.5 hai. Sizes 0.2, 0.3, 0.45, 0.675, 1.0125 hain: 4 steps ke baad bahar. Formula ln 5 / ln 1.5 = 1.609 / 0.405 = 3.97 deta hai, upar round karke 4.

**Kyun ye example?** Quotient poore number se zara sa neeche hai, isliye neeche round karne par ek step kam rehta.

### Brute force

Har axis ko uske factor se guna karte jao jab tak koi baad ke paar na ho. $10^{12}$ mein ek hisse ki badhat par isme $10^{14}$ se zyada steps lagte hain.

### Optimal

Ek step $w_i$ ko $1 - s h_i$ se guna karta hai. Uska size $1 + x$ hai, jahan $x = \max(-s h_i,\ s h_i - 2)$, aur axis tabhi badhti hai jab $x > 0$. Bahar ka matlab $|w_i| (1 + x)^k \ge R$ hai, isliye $k$ yani $(\ln R - \ln |w_i|) / \ln(1 + x)$, upar round kiya hua. `log1p` chhote $x$ ke digits bachata hai, aur do logarithms ka farq $R / |w_i|$ se bachata hai, jo overflow ho sakta hai. Jo start pehle se bahar ho use sabse pehle sambhaalo.

## Code likho

Input padho, `leaves_the_pass` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) hai aur extra space O(d) hai.

Aam galti: `log(1 + x)` likhna. $x = 10^{-12}$ par jod mein $x$ ke sirf lagbhag chaar digits bachte hain, aur ginti billions se galat ho jaati hai.

**Fixed factor wali badhat logarithm mein seedhi line hai, isliye samay logarithm se poochho.**
