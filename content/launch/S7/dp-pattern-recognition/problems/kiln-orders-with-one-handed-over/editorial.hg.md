## Samasya

**Apni bhatti ke liye orders aur padosi ke liye zyada se zyada ek chunkar sabse zyada kamao.**

```text
Input    Output
4        120
3 3 50
2 4 40
2 5 30
6 5 99
```

50 wala order de dene se 40 aur 30 wale orders ke liye 4 ghante bachte hain, total 120.

## Samasya samjho

- Apni bhatti ka order pehle wale saare orders ke baad khatam hota hai.
- Padosi wale order ke liye sirf `t ≤ d` chahiye.
- Order mana karne ka koi kharcha nahi.

> **Note:** Jo set time par ho sakta hai wo deadline kram me bhi ho sakta hai, isliye sort karne se kuch nahi khota.

## Hal tak pahuncho

### Example 1: do orders aur ek madadgar

Orders (3 ghante, 3 tak, 10) aur (3 ghante, 4 tak, 12). Apni bhatti ek hi kar sakti hai, dono ko 6 ghante chahiye. Padosi ke saath dono hote hain, 22.

**Kyun ye example?** Isse dikhta hai ki madad us order ke liye keemti hai jiske liye bhatti me jagah nahi.

### Brute force

Har order chhodo, ghar pakao ya de do. Ye 3 ki power n plans hain.

### Optimal

Orders deadline se sort karo. free[x] ho zyada se zyada x ghanton ki best kamai jab padosi khaali hai, aur used[x] use lene ke baad. Order apni bhatti me tab fit hai jab naya total x uski deadline tak ho. Wo free state ko used state me bhi le ja sakta hai, paisa jodkar aur ghante jode bina. used ko free se pehle update karo taaki order ek hi baar gina jaaye.

## Code likho

Input padho, `bestPay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kiln-orders-with-one-handed-ov-run]]

Time complexity O(n · D), D = largest deadline hai aur extra space O(D) hai.

Aam galti: bina soche sabse mehnga order padosi ko dena. Wahi order dena hai jo sabse zyada rok raha hai.

**Ek baar ki madad bas table ki doosri copy hai.**
