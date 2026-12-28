## Samasya

**Kai sunne walon wale program ko theek karo taaki har sunne wale ke apne weights ka jod 1 ho.**

```text
Input     Output
1         0.422319 0.155362 0.422319
2 3 2 1   0.063379 0.468311 0.468311
1 0       20.000000
0 2       24.049316
1 0
0 1
1 1
10
20
30
```

Pehle sunne wale ke scores 1, 0 aur 1 hain. Uska softmax sirf inhi teen ko dekhta hai, isliye do barabar scores ko barabar weight milta hai.

## Samasya samjho

- `W` mein har sunne wale ki ek row aur har bolne wale ka ek column hai.
- Row ka jod 1 hai. Column batata hai ki ek bolne wale ko kitna suna gaya, uska jod 0 se `m` tak kuch bhi ho sakta hai.
- Galat axis par koi error nahi aata, kyunki dono axis ke shapes baith jaate hain.

> **Note:** Jab sunne wale aur bolne wale barabar hon, to laaparwah code ke shapes bhi sahi lagte hain. Aise code ko hamesha do alag numbers se test karo.

## Hal tak pahuncho

### Example 1: do sunne wale, do bolne wale

Scores: pehli row 2 aur 0, doosri row 1 aur 1. Rows par: 0.88 aur 0.12, phir 0.5 aur 0.5. Kharab program columns par chalta hai: pehle mein 0.73 aur 0.27, doosre mein 0.27 aur 0.73. Uski pehli row 0.73 aur 0.27 hai, jiska jod yahan sirf kismat se 1 hai, par numbers galat hain.

**Kyun ye example?** Isse dikhta hai ki row ka jod 1 hona zaroori hai, par sirf usse map sahi saabit nahi hota.

### Brute force

Seedhe loops mein ek ek sunne wale ko lo. Jawab sahi hai, par 60,000 cells aur har ek mein 8 guna Python mein dheema hai.

### Optimal

Scores ka shape `(m, n)` hai. Sabse bada score axis 1 par lo aur jod bhi axis 1 par, dono mein axis ko size 1 ka bacha kar, taaki har row apne hi number se khiske aur divide ho.

## Code likho

Input padho, `listen_all` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m * n * (d + p)) hai aur extra space O(m * n) hai.

Aam galti: Sirf jod ko theek karna. Agar sabse bada score ab bhi column se aaye, to row ka har cell alag maatra se khisakta hai aur weights badal jaate hain.

**Poocho ki dhyaan kinme bant raha hai: softmax unhi par chalta hai, yaani bolne walon par.**
