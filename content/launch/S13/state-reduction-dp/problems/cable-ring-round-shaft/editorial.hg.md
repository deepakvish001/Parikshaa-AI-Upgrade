## Samasya

**Har panel me ek hole chuno taaki holes aur band cable sabse saste hon.**

```text
Input       Output
3 5         8
2 1 3
4 1 9 3 5
2 8 1 7 6
9 6 5 1 2
```

Holes 4, 3, 4 ka kharcha 5 hai, aur cable seam 1 aur 2 par ek ek step mudti hai, 2 + 1 me. Saare holes height 4 par hote to 3 + 7 + 1 = 11 lagte.

## Samasya samjho

- Aakhri seam end ko start se baandhti hai, to start height state ka hissa hai.
- Seams ke daam alag hain, par hamesha height ke fark ke saath barabar badhte hain.
- Start heights 40000 tak ho sakti hain.

> **Note:** Ek start ke liye heights par ek pass upar aur ek pass neeche kharche ko seam ke paar le jaata hai.

## Hal tak pahuncho

### Example 1: do rings jo cross karti hain

Ek ring heights 1, 3, 1 leti hai aur doosri 2, 2, 2. Wo do baar cross karti hain. Har panel me neeche wala hole lo: 1, 2, 1. Upar wala lo: 2, 3, 2. Holes wahi hain, aur har bend 1 ho to cable pehle bhi 4 ki hai aur baad me bhi 4 ki.

**Kyun ye example?** Dono nayi rings ke starts wahi 1 aur 2 hain, aur wo cross nahi karti.

### Brute force

Har start ke liye alag search poori deewar ko `m` baar dekhti hai, 3 panels par karib 5 billion steps.

### Optimal

Ek seam par bina cross wale height pairs kabhi cross wale pairs se mehnge nahi hote. To kisi bhi do best rings ke neeche wale holes aur upar wale holes bhi unhi starts ki best rings hain. Beech wala start solve karo aur uski ring yaad rakho. Neeche ke starts ki rings us par ya uske neeche reh sakti hain, upar ke starts ki us par ya uske upar. Dono hisson me yahi karo. Ek round me hisse sirf border rings par overlap karte hain, to round ka kharcha karib `n · m` hai, aur `log m` rounds hain.

## Code likho

Input padho, `cheapestRing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cable-ring-round-shaft-run]]

Time complexity O(n · m · log m) hai aur extra space O(n · m) hai.

Aam galti: sabse saste khule raaste ko ant me band karna.

**Agar best raaston ko cross nahi karna padta, to ek raasta baaki sabka kaam kaat deta hai.**
