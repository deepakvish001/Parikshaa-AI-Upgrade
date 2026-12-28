## Samasya

**Akele weights aur saare pairs ke weights se guess karo, phir ek gradient step lo, pairs par ek ek karke gaye bina.**

```text
Input         Output
1             3.00000000 6.00000000
2 3 1 0.1 0   0.90000000 0.90000000 0.00000000 1.90000000
1 2 0 3       0.80000000
1 0 1 4       0.50000000
1 1 0 2       1.90000000
1
0.5
2
```

Error sirf trip 2 mein hai, 2, isliye sirf columns 0 aur 2 hilte hain, jo wahan zero nahi hain; column 1 ke numbers wahi rehte hain.

## Samasya samjho

- Pair ke liye do alag columns chahiye, isliye ek column ho to wo hissa 0 hai.
- `x` koi bhi number ho sakta hai, sirf 0 ya 1 nahi.
- Penalty mein `w0` nahi hai.

> **Note:** Pairs `V` ki rows share karte hain, isliye model aise pair ko bhi jaanch sakta hai jo usne kabhi saath nahi dekha. Isi wajah se ye recommenders ki khaali khaali tables par achha chalta hai.

## Hal tak pahuncho

### Example 1: teen numbers

Maano $a$ = 2, 3, 5 aur `k` = 1. Pairs 6 + 10 + 15 = 31 hain. Sum 10 hai, uska square 100, squares ka sum 4 + 9 + 25 = 38, aur (100 − 38) / 2 = 31.

**Kyun ye example?** Dono tareeke itne chhote hain ki haath se check ho jaate hain.

### Brute force

Columns par do nested loops. 2000 columns, 50 trips aur `k` = 8 par ye 800 million products hain, aur slopes usse bhi mehngi hain.

### Optimal

$S = XV$ nikalo, har trip ke liye `k` sums ki ek row. Pairs $S^2 - X^2 V^2$ ke sum ka aadha hain. Slope ke liye column $i$ khud ko chhodkar $s$ ki har cheez se milta hai: $x_i s - x_i^2 v_i$. Saari trips par ye $X^\top (e \odot S)$ minus $V$ guna $(X^2)^\top e$ hai, bhaag `m`, plus penalty.

## Code likho

Input padho, `pair_model_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m * n * k) hai aur extra space O(m k + n k) hai.

Aam galti: $X^2 V^2$ ki jagah $X V^2$ likh dena. 0 aur 1 wale columns par dono barabar hain, isliye galti tab tak chhupi rehti hai jab tak koi asli number na aaye.

**Saare pairs chahiye hon to sum ka square karo aur jo pair nahi hai use hata do.**
