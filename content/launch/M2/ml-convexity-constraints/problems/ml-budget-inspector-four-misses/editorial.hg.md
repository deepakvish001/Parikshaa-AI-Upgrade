## Samasya

**Har proposal ke chaar miss naapo aur pehle fail hone wale ka naam batao.**

```text
Input                  Output
1                      0.000000000 0.000000000 0.000000000 0.000000000 best
2 1 1 4                1.000000000 0.000000000 0.000000000 0.000000000 rules
2.00 1.00              0.000000000 0.000000000 5.000000000 0.000000000 slack
-1.00 2.00             0.000000000 0.000000000 0.000000000 3.000000000 slope
-7.00 -4.00
1.00 0.00 2.00
0.00 1.00 3.00
2.00 3.00 3.00 -2.00
2.00 2.00 3.00 0.00
1.00 3.00 5.00 -2.00
2.00 3.00 0.00 -2.00
```

Proposal 1 (2, 3) hai, prices 3 aur -2. Slopes 4 - 7 + 3 = 0 aur 6 - 4 - 2 = 0 hain, dono rules theek baithte hain, isliye ye best hai.

## Samasya samjho

- Exact rule dono taraf dhakel sakta hai, isliye uski price negative ho sakti hai.
- Limit sirf wapas dhakel sakti hai, isliye uski price 0 ya zyada hai.
- Kisi tarah ka rule ho hi nahi (limits nahi, exact rules nahi) to miss 0 hai.

> **Note:** Jaanch hal karne se bahut sasti hai. Isi liye solvers run ke ant mein yahi numbers batate hain.

## Hal tak pahuncho

### Example 1: ek limit wali cost

Cost x² - 10x, limit x ≤ 3. x = 3 par slope 6 - 10 = -4 hai: cost abhi bhi daayin taraf kheenchti hai. Price 4 utni hi taakat se wapas dhakelti hai, isliye x = 3 price 4 ke saath best hai. x = 5 par slope 0 hai par rule 2 se toota hai.

**Kyun ye example?** Kheench aur dhakka ek hi line par dikhte hain.

### Brute force

Ek baar mein ek proposal jaancho aur har slope poore expression mein `x` ki ek entry ko 1 upar aur 1 neeche karke naapo. Quadratic ke liye ye exact hai, par har slope ke liye do poore hisaab lagte hain.

### Optimal

`X @ A.T - b` aur `X @ E.T - f` sab proposals ke liye ek baar nikalo. Har sabse badi value 0 se shuru karo, isse khaali tables aur har jagah room wale proposals bhi sambhal jaate hain. Aadhe $x^\top Q x$ ke slope ki entry `j` mein `Q` ki row `j` ka aadha aur column `j` ka aadha aata hai. Kuch fail na ho to `argmax` 0 kehta hai, isliye us case ka apna jawab 4 chahiye.

## Code likho

Input padho, `inspect` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K · d · (d + m + p)) hai aur extra space O(K · (d + m + p)) hai.

Aam galti: Slope ke liye `Q @ x` lagana. Symmetric `Q` par ye sahi hai, isliye aasaan tests galti nahi dikhate.

**Rules maane gaye, prices ka sign sahi, bachi hui limits muft, aur sab taakatein barabar.**
