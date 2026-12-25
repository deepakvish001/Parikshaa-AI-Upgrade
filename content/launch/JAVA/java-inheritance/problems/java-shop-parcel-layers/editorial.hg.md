## Samasya

**Kai parton wale parcel ka daam kaise nikaalein jab har parat andar wali par banti hai?**

```text
Input       Output
2           item 100 300
0 100 300   item+box 215 600
1 200 400
```

Goods 200 aur card 20 wala gift box pehle 215 ka box hai. Uska das-va hissa 21 hai, to cost 256, aur weight 400 plus 200 plus 50. Courier parcel 550 grams ka hai, jisme do blocks shuru hote hain.

## Samasya samjho

- `CourierBox` gift box bhi hai, box bhi aur pack bhi.
- Postage poore parcel ke weight par lagti hai, sirf saamaan par nahi.

> **Note:** shuru hua block poora gina jaata hai.

## Hal tak pahuncho

### Example 1: post se halka parcel

Goods 40, 100 grams, card 3 aur km 5 lo. Box se 55 rupaye aur 300 grams hote hain. Gift parat 5 aur 3 jodti hai, to 63, aur weight 350. Ek block shuru hua hai, to courier 5 jodkar 68 print karta hai.

**Kyun ye example?** har parat neeche wali ke upar ek baar judti dikhti hai.

### Brute force

Har type ka poora formula sirf saamaan se likhna chal jaata hai, par phir box ka rule teen jagah dohraya jaata hai.

### Optimal

Har class method override karti hai, `super` se wahi method bulati hai, aur apna hissa jodti hai. Label aur weight bhi aise hi badhte hain. `CourierBox` ke andar seedha `grams()` call is object ka version chalata hai, jo gift box ka weight hai, kyunki `CourierBox` use override nahi karta. Constructors purani values upar bhejte hain aur sirf naya field rakhte hain.

## Code likho

Ek `CourierBox` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: blocks ki ginti neeche round karna, ya card jodne ke baad das-va hissa lena.

**Har parat ko sirf apna joda hua hissa pata ho.**
