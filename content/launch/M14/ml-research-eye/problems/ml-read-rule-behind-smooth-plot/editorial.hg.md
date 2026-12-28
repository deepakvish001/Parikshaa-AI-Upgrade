## Samasya

**Wo start aur factor dhoondo jinse raw log se plot ki curve bani, phir curve ke wo points nikalo jo padhe nahi gaye.**

```text
Input                               Output
1                                   1.109356 0.000227 0.249130
6 2 4                               1 0.734
8.500 6.100 nan 7.200 3.900 4.400   8.500000 7.115917 7.152913 5.415337
2 5
7.116 5.934
1 3 4 6
```

Sirf start 1 aur factor 0.734 dono points 7.116 aur 5.934 ke 0.0005 ke andar se guzarta hai. Baaki starts ka sabse achha gap 1.109356 aur 0.249130 hai.

## Samasya samjho

- Gap saare padhe hue points mein sabse badi chook hai, average nahi.
- Sahi rule ka gap lagbhag kabhi 0 nahi hota, kyunki points round kiye gaye the.
- Poochi gayi rows kahin bhi ho sakti hain, `nan` wali row par bhi, jahan curve apni value dohrati hai.

> **Note:** Teeno starts mein farq $w^{c}$ wale hisson ka hai. $1 / (1 - w)$ ke kuch guna loss ke baad ye mit jaate hain, aur teeno curves ek ho jaati hain.

## Hal tak pahuncho

### Example 1: haath se do loss

Loss 8 aur 4 lo, factor 0.5. Zero se $s$ pehle 4 aur phir 4 hai. Corrected curve 4 / 0.5 = 8 aur phir 4 / 0.75 = 5.333333. First wali curve 4 + 0.5 · 8 = 8 aur phir 4 + 0.25 · 8 = 6.

**Kyun ye example?** Row 1 par corrected aur first wali curve dono 8 hain, isliye wahan ka point unhe alag nahi kar sakta. Row 2 kar sakti hai.

### Brute force

2700 mein se har curve rows ke loop se banao. 60,000 rows par ye 162 million dheeme steps hain.

### Optimal

Har factor ka ek average array mein rakho, sab zero se shuru, aur har row par ek baar update karo. Padhi gayi rows par use rakh lo. Ab tak $c$ loss hon to start 1 $s / (1 - w^{c})$ hai aur start 2 $s + w^{c} \cdot y_1$ hai. Points mein sabse badi chook lo, phir factors mein sabse chhoti. Jeetne wali curve ko aakhri poochi gayi row tak dobara banao.

## Code likho

Input padho, `read_plot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(900 n) hai aur extra space O(900 r + n) hai.

Aam galti: $c$ mein `nan` rows ginna. Tab har fail hui row ke baad corrected curve neeche reh jaati hai, koi rule fit nahi hota, aur sabse chhota gap phir bhi ek naam de deta hai.

**Sabse chhota gap hamesha hota hai; jawab sirf wahi gap hai jo rounding ke andar ho.**
