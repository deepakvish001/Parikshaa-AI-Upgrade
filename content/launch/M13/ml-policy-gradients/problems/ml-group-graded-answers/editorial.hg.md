## Samasya

**Ek hi sawaal ke answers ke marks se clip wala loss banao jisme reference model ka patta ho, aur uski value aur aakhri layer ke liye poora slope do.**

```text
Input             Output
1                 0.052325
2 1 2 2 0.2 0.4   -0.417604 0.417604
5 1.0
5 0.0
0 0 1.0
1 1 1.0
1.098612 0.0
1.098612 0.0
0.0 0.0
```

Dono dhakke milkar (-0.5, 0.5) dete hain. Patta unke khilaaf 0.4 guna 0.205990 se kaam karta hai.

## Samasya samjho

- Jis sawaal ke saare answers ko barabar marks mile, wo nahi batata ki kaunsa answer behtar hai.
- Har answer ka wazan barabar hai, chaahe usme kitne bhi tokens hon.
- Patta har token par kaam karta hai: clip hua, bina clip ka, aur barabar marks wale sawaalon mein bhi.

> **Note:** Spread se divide karne par aasaan aur mushkil sawaal barabar taakat se dhakelte hain. Keemat: jis sawaal ke 100 mein se 1 answer sahi ho, us answer ka advantage 10 ke paas ho jaata hai.

## Hal tak pahuncho

### Example 1: patte ka slope

Chances 0.8 aur 0.2, reference 0.5 aur 0.5. Log ratios 0.4700 aur -0.9163 hain. Chances ke hisaab se unka mean 0.8 * 0.4700 - 0.2 * 0.9163 = 0.1927 hai. Slopes 0.8 * (0.4700 - 0.1927) = 0.2218 aur 0.2 * (-0.9163 - 0.1927) = -0.2218 hain. Inka jod 0 hai, jaisa softmax scores ke slopes ka hona hi chahiye.

**Kyun ye example?** Isme wo formula hai jise kai log mean chhod kar galat kar dete hain.

### Brute force

Ek baar mein ek token, W ka ek number: 8,000 tokens, 72 weights aur har ek ke teen softmax. Har answer ke liye usi sawaal ke baaki answers dhoondhne mein N * N baar aur dekhna padta hai.

### Optimal

Score z(u) ke liye p(v) ka slope p(v) * (1 agar u = v) - p(v) * p(u) hai. Ise p * log(p / q) ke sum mein daalo to p * (log(p / q) - KL) milta hai, kyunki log p ke slopes ka jod, p se wazan dekar, 0 hota hai. Free hissa -A * r * (one-hot - p) deta hai. Dono rows jodo, 1 / (N * lambai) se wazan do, aur H ke saath ek product W ka slope de deta hai. Har jagah log chances ke saath kaam karo, taaki log ke andar koi chance kabhi 0 na ho.

## Code likho

Input padho, `group_lesson` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N log N + K * d * V) hai aur extra space O(K * V) hai.

Aam galti: `std > 0` jaanchna. 0.1 ke teen marks ka computed mean 0.10000000000000002 aur spread lagbhag 1e-17 hota hai, aur division bina baat ke 1 jitne advantages bana deta hai.

**Marks dhakelte hain, reference kheenchta hai, aur dono har token ki slopes ki ek row se bolte hain.**
