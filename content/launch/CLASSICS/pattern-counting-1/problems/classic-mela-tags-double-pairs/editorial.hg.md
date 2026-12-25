## Samasya

**Batao ki saare tags aise pairs me bat sakte hain ya nahi jinme ek number doosre ka double ho.**

```text
Input         Output
6             YES
4 0 1 2 0 2
```

Dono zero aapas me jud jaate hain. Tag 1 ek 2 leta hai, aur doosra 2, 4 leta hai, to har tag use ho gaya.

## Samasya samjho

- Pair `x` aur `2x` hota hai, to dono numbers ka sign ek hi hota hai, ya dono zero hote hain.
- Har tag theek ek baar use hota hai, to numbers ke counts matter karte hain, sirf unka hona nahi.
- Sirf `YES` ya `NO` poocha gaya hai.

> **Note:** Negative numbers me double chhoti value hoti hai: -3 ka double -6 hai.

## Hal tak pahuncho

### Example 1: negatives wali ek chain

-4, 2, -2, 1 lo. Absolute value ke order me pehle 1, phir 2 aur -2, phir -4. 1, 2 ko le leta hai. -2, -4 ko le leta hai. Kuch nahi bacha, to jawab YES.

**Kyun ye example?** Seedhi value se sort karoge to -4 se shuru karke -8 dhoondhoge aur fail ho jaoge, jabki pairing maujood hai.

### Brute force

Pehla free tag lo, har fit hone wala partner try karo, aur baaki ko usi tarah solve karo. Tareeke factorial ki tarah badhte hain, to lagbhag 20 tags ke baad ye nahi chalta.

### Optimal

Bache hue numbers me sabse chhoti absolute value wala `x` dekho. Uska half zero ke aur paas hai, to koi half bacha nahi, aur `x` sirf `2x` ke saath ja sakta hai. Ye choice majboori hai. Saare numbers map me gino, tags ko absolute value se sort karo, aur har bache hue tag ke liye ek `x` aur ek `2x` hata do. `2x` na bache to `NO`. Zero apne aap theek chalta hai, wo doosra zero leta hai.

## Code likho

Input padho, `canPairAll` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mela-tags-double-pairs-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: value se sort karna. Tab negative numbers ulte order me aate hain. Doosri galti: sirf partner ka hona check karna aur counts bhool jaana.

**Wahan se shuru karo jiske paas sirf ek hi partner ho sakta hai.**
