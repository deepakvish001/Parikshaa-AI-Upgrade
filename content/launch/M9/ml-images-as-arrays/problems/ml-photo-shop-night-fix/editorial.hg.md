## Samasya

**Us program ko theek karo jo brightness jodta hai, contrast badalta hai aur gamma se greys ko modta hai.**

```text
Input          Output
2              255.000000 140.000000 40.000000
1 3 1          0.000000
40 1.00 1.00   124.250980
250 100 0
2 1 1
0 2.00 2.00
20
153
```

250 + 40 = 290 hai, jo kat kar 255 hota hai. Bigda program wahan 34 paata hai, deewar se bhi gehra. Value 20 gir kar -88 hoti hai aur power se pehle 0 honi chahiye.

## Samasya samjho

- Steps ka order tay hai, aur kaatna ek hi baar hota hai, contrast ke baad.
- Contrast ka beech 128 hai, photo ka mean nahi.
- Result float array hai, bina round kiye.

> **Note:** `uint8` array ghoom kar 0 par aaye to NumPy koi warning nahi deta. Sirf photo se pata chalta hai.

## Hal tak pahuncho

### Example 1: lamp ka ek pixel

Lamp ki value 240 hai, brightness 60, contrast 0.5, gamma 1. Floats mein: 300, phir 128 + 0.5 · 172 = 214. `uint8` mein sum 300 - 256 = 44 hai, aur contrast use 86 bana deta hai. Floats hon par brightness ke baad kaata jaaye, to 300 pehle 255 aur phir 191.5 banta hai. Teeno mein sirf pehla number sahi hai.

**Kyun ye example?** Ek chamakdar pixel dono galtiyan dikha deta hai, ek ke baad ek.

### Brute force

Har number par plain Python numbers se chaar steps karo. Wo kabhi ghoom kar 0 par nahi aate, isliye ye tez version ki achhi jaanch hai.

### Optimal

Do galtiyan hain. Pehli, sum `uint8` mein chalta hai, aur floats mein badalna ek line der se aata hai. Use sum se pehle le jao. Doosri, kaatna galat jagah hai. Contrast se pehle wo saari chamakdar lights ko barabar kar deta hai, aur gamma ke baad bahut der ho jaati hai, kyunki negative number ki tooti power `nan` hai. Isliye kaatna contrast aur gamma ke beech aata hai, ek baar.

## Code likho

Input padho, `fix_night_photo` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(HWC) hai aur extra space O(HWC) hai.

Aam galti: Pehle sum ke baad type badalna. Tab tak nuksaan ho chuka hota hai, aur floats galat numbers ko poori sachchai se rakhte hain.

**Pehle sum se pehle floats mein jao, aur wahan kaato jahan agle step ko range chahiye.**
