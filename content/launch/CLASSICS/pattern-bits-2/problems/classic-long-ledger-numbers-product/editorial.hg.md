## Samasya

**Do poore numbers ko multiply karo jo strings ke roop me diye hain, har ek me 400000 digits tak.**

```text
Input   Output
1234    2644462
2143
```

Dono numbers `12|34` aur `21|43` me katte hain. High product 252, low wala 1462, aur jod 46 aur 64 ka product 2944 hai. To beech wala hissa 1230 hai aur jawab 2644462.

## Samasya samjho

- Numbers text hain; koi aam integer type unhe nahi rakh sakta.
- Dono numbers ki length bahut alag ho sakti hai.
- Zero ek `0` likha jaata hai, aur zero product bhi.

> **Note:** Kuch languages me big integer type hota hai. Wo poora idea chhupa deta hai; interview me split khud likho.

## Hal tak pahuncho

### Example 1: 58 guna 47

High parts 5 aur 4, low parts 8 aur 7. High product 20, low product 56. Jod 13 aur 11 se 143 milta hai. Beech wala 143 - 20 - 56 = 67. To jawab 20·100 + 67·10 + 56 = 2726.

**Kyun ye example?** Chhote numbers me ghatana aur carry saaf dikhte hain.

### Brute force

Har digit ko har digit se multiply karo. Har number me 400000 digits hon to ye 1.6·10^11 steps hain. Chaar digits ek cell me pack karne par bhi 10^10 lagte hain.

### Optimal

`a = ah·B + al` aur `b = bh·B + bl` likho, jahan `B` das ki power hai. Product `ah·bh·B² + (ah·bl + al·bh)·B + al·bl` hai. Beech wala bracket `(ah + al)(bh + bl) - ah·bh - al·bl` ke barabar hai. To chaar ki jagah aadhi length ke teen products kaafi hain. Tukde chhote hone tak recursion, phir seedha multiply. Carry sirf ek baar, aakhir me.

## Code likho

Input padho, `multiply` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-long-ledger-numbers-pr-run]]

Time complexity O(n^1.585) hai aur extra space O(n) hai.

Aam galti: Dono numbers ko alag jagah se kaatna, ya length odd hone par jod ka extra top tukda kho dena.

**Har level par chaar me se ek product bachane se growth n² se lagbhag n^1.585 ho jaati hai.**
