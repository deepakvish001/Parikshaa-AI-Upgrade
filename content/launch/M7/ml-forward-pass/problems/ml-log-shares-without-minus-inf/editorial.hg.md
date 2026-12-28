## Samasya

**Har softmax share ka log aur mean loss do, bina door ke scores ko khoye.**

```text
Input      Output
1          500.346574
2 3        -0.693147 -0.693147 -inf
1 1 -inf   0.000000 -1000.000000 -1000.000000
1000 0 0
0 1
```

Do barabar classes `log(1/2)` deti hain. Leader se 1000 neeche wali class ka log share -1000 hai, jabki uska share store hone ke liye bahut chhota hai.

## Samasya samjho

- `-inf` us class ka nishaan hai jise share nahi milta.
- Sirf ek row ke andar ke gaps maayne rakhte hain; rows ek doosre ko nahi chhooti.
- Loss har row se ek number padhta hai, sahi class par.

> **Note:** Log se pehle chhota sa number jodna pareshani ko sirf chhupata hai. Phir network kitna bhi galat ho, loss badhna band kar deta hai.

## Hal tak pahuncho

### Example 1: do classes ki ek row

Scores 3 aur 803, sahi class 0. Sabse bada 803 hai, isliye gaps -800 aur 0 hain. `exp` ka sum 0 + 1 = 1 hai aur uska log 0. Log shares -800 aur 0 hain, aur loss 800.

**Kyun ye example?** Class 0 ka share 0 store hota hai, phir bhi uska log share bilkul sahi nikalta hai.

### Brute force

30 digits aur ten ki badi powers wale numbers formula ko seedha chala sakte hain. Ye sahi hai, par aisa hisaab software mein hota hai aur arrays se bahut dheema hai.

### Optimal

Fraction ka log upar ke log mein se neeche ka log ghatane par milta hai, aur `exp(z)` ka log khud `z` hai. Pehle row ka sabse bada score ghatao, kyunki isse koi share nahi badalta. Ab har `exp` zyada se zyada 1 hai aur ek to theek 1 hai, isliye sum ka log finite hai.

## Code likho

Input padho, `log_shares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n c) hai aur extra space O(n c) hai.

Aam galti: Poori table ke liye ek hi sabse bada score lena. Usse bahut neeche wali row ka sum 0 ho jaata hai.

**Jab log chahiye, to share ko kabhi store mat karo.**
