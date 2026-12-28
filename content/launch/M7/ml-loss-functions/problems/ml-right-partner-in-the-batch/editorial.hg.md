## Samasya

**Vectors ke do sets ko direction se milao, dono taraf se, aur diye gaye vectors ke liye slopes nikaalo.**

```text
Input         Output
1             0.65663084
1 2 2 0.200   -0.40939280 0.30704460
5             0.00000000 -1.46211716
5 7           1.09658787 0.00000000
3.00 4.00
1.00 0.00
0.00 1.00
```

Bill ke scores 3 aur 4 hain, aur galat line aage hai. `A` ka slope (3, 4) se right angle par hai: -0.4094 · 3 + 0.3070 · 4 = 0.

## Samasya samjho

- Har cost pehle partners par mean hai, phir unpar mean jinka partner hai.
- Dono directions ek hi table ke alag softmax lete hain.
- Vector jitna lamba, uska slope utna chhota.

> **Note:** Kam temperature scores ko bada karta hai, isliye `exp` se pehle har row ka sabse bada score ghatao.

## Hal tak pahuncho

### Example 1: ek row mein do partners

Scores 0, 0 aur 0, partners 1 aur 2. Har chance 1/3 hai aur cost log 3 = 1.0986 hai. Target row 0.5, 0.5, 0 hai, isliye scores ke slopes -0.1667, -0.1667 aur 0.3333 hain.

**Kyun ye example?** Isse dikhta hai ki kai partners wali row ka target ek saanjha target hai, kai alag rows nahi.

### Brute force

Bills, lines aur coordinates par loops chalao. 1200 bills, 1160 lines aur 32 numbers par sirf table ke liye 45 million steps hain.

### Optimal

Ek direction ke liye ek function likho: stable log-softmax, partners par $1 / |P_i|$ wali target row, aur un rows par mean jinke partners hain. Scores ke liye uska slope chances minus target hai. Use table par aur uske transpose par chalao, slopes jodo, aadha karo aur $\tau$ se divide karo. Doosri taraf ke unit vectors ke saath ek product har unit vector ka slope deta hai. Phir vector ki direction wala hissa hatao aur length se divide karo.

## Code likho

Input padho, `partner_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · m · dim) hai aur extra space O(n · m) hai.

Aam galti: Unit vectors par hi ruk jaana. Training phir bhi lagbhag sahi taraf jaati hai, isliye galti chhupi rehti hai.

**Jaane ka raasta chhote stages mein banao, wapasi khud ban jaati hai.**
