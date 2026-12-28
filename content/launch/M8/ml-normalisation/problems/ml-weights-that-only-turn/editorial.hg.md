## Samasya

**Un weights ki lambai ke saath chalo jinka loss sirf direction dekhta hai, aur dhundo ki wo kahan rukti hai.**

```text
Input       Output
1           60.000000000
2 1 0.5 1   1.118033989 0.800000000 1.074569932
1.0 2.0     1.118033989 0.800000000 1.074569932
1.0 1.0
```

Lambai 1 se decay 0.5 chhodta hai aur lambai 1 ka step right angle par aata hai: 0.25 + 1 = 1.25. Rate 1 / 1.25 = 0.8 hai.

## Samasya samjho

- `size` gradient ki lambai sirf tab hai jab weight ki lambai 1 ho.
- `settled` pehli lambai par nirbhar nahi hai.
- `turn` sirf `lr * decay` par nirbhar hai.

> **Note:** Isliye norm layer ke neeche decay model ko saral nahi banata. Wo weights ko chhota rakhta hai, aur isse effective rate ko bada.

## Hal tak pahuncho

### Example 1: lr 0.5, decay 0.4, size 2, lambai 1

p 0.2 hai, isliye decay 0.8 chhodta hai. Step ki lambai 0.5 · 2 / 1 = 1 hai. Nayi lambai ka square 0.64 + 1 = 1.64. Settled: lambai ka square 1 / √0.36 = 1.667. Turn ka cosine 0.8 hai: 36.87 degree.

**Kyun ye example?** Isme numbers 0.6, 0.8 aur 1 hain, isliye right angle dikh jaata hai.

### Brute force

Plane mein ek vector rakho aur tab tak steps lo jab tak kuch na badle. Sahi hai, par hazaaron vectors ke liye dheema, aur settled lambai ki khoj ko extra digits chahiye.

### Optimal

Weight ke saath saath chalne se kuch nahi badalta, isliye gradient ka uske saath koi hissa nahi. Weight dugna ho to wahi move direction mein aadha hota hai, isliye gradient aadha ho jaata hai. Pythagoras agli lambai ka square deta hai. Saare vectors ko saath chalao jab tak wo ruk na jaaye. Naya barabar purana rakhne se settled lambai ka square `lr * size / sqrt(p * (2 - p))` milta hai.

## Code likho

Input padho, `turning_life` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(M / (lr · decay)) at most hai aur extra space O(M) hai.

Aam galti: `1 - (1 - p)^2` ko waise hi likh dena. p 10 ki power -12 ke paas ho to sirf lagbhag chaar digits bachte hain.

**Norm layer ke neeche weight ki lambai bas ek chhupa hua learning rate hai.**
