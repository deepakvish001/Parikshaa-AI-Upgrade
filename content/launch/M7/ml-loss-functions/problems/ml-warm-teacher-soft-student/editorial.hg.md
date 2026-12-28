## Samasya

**Labels wale loss ko teacher tak ki garam doori ke saath mix karo, aur har student logit ka slope do.**

```text
Input           Output
1               0.69314718 0.04095630 0.36705174
1 2 2.00 0.50   -0.32142857 0.32142857
0
0.00 0.00
0.6400 0.3600
```

Garam teacher 4/7 aur 3/7 hai jabki student aadha-aadha kehta hai. Label aur teacher dono pehle jawab ko upar chahte hain, isliye uska slope negative hai.

## Samasya samjho

- Student do baar kaam aata hai: labels ke liye thanda aur teacher ke liye garam.
- Root chhote chances ko uthata hai, lekin 0 to 0 hi rehta hai.
- Teacher fixed hai: use koi slope nahi milta.

> **Note:** Teacher ke logits ko $T$ se divide karna aur uske chances par power $1/T$ lagana ek hi baat hai, kyunki $\exp(l / T) = \exp(l)^{1/T}$ aur baaki cancel ho jaata hai.

## Hal tak pahuncho

### Example 1: sure teacher, T = 2

Chances 0.81 aur 0.19 pehle 0.9 aur 0.436 bante hain, phir 0.674 aur 0.326. Barabar student ka u dono par 0.5 hai. Pehle logit ka soft slope 2 · (0.5 - 0.674) = -0.35 hai.

**Kyun ye example?** Isme temperature ke dono kaam dikhte hain: kamzor jawab 0.19 se 0.326 par uthta hai, aur slope wapas scale hota hai.

### Brute force

Lists ke saath row by row kaam karo aur zeros chhod do. Numbers sahi hain, lekin har step par plain Python mein 30,000 cells dheeme hain.

### Optimal

Ek function stable log-chances deta hai: row ka sabse bada logit ghatao, phir sum ka log. Ise `s` par aur `s / T` par chalao. Teacher ki table par power $1/T$ lagao aur har row ko uske sum se divide karo. Uska log wahin lo jahan wo 0 se upar ho. Ek row ke hard loss ka slope $p$ hai, label par 1 kam; soft loss ka $T^2 \cdot (u - v) / T$. Dono mix karo aur $n$ se divide karo.

## Code likho

Input padho, `student_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · k) hai aur extra space O(n · k) hai.

Aam galti: Slope se $T^2$ chhod dena. Loss sahi dikhta hai, par zyada temperature par teacher ki awaaz lagbhag gayab ho jaati hai.

**Dono taraf ko barabar garam karo, phir temperature ka hisaab chukao.**
