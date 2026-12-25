## Samasya

**Purane pass ke bits `i` se `j` ko plan ke bits se badal do.**

```text
Input       Output
2           106
96 5 1 3    169
137 5 3 5
```

Pehle case me field khaali hai, to plan seedha din 1 par jud jaata hai. Doosre case me din 3 pehle se mark tha aur rehta hai, aur din 5 judta hai.

## Samasya samjho

- Number ka bit `d` din `d` ko batata hai.
- Field me `j - i + 1` din hain.
- Plan ka bit `0` din `i` par jaata hai.

> **Note:** Plan hamesha field me fit hota hai, isliye wo din `j` ke upar nahi jaata.

## Hal tak pahuncho

### Example 1: ek mark kiya din jise hatana hai

`old = 29` lo, jisme din 0, 2, 3 aur 4 mark hain. Plan `1` din 2 se 4 ke liye hai, to wahan sirf din 2 mark rehna chahiye. Din 2 se 4 ka mask 28 hai. Saaf karne par 1 bachta hai. Din 2 par khiskaya plan 4 hai. Jawab 5.

**Kyun ye example?** Din 3 aur 4 mark the aur plan mana karta hai. Sirf OR unhe rehne deta.

### Brute force

31 dino ko 0 aur 1 ki list rakho, plan ko positions `i` se `j` me copy karo aur number dobara banao. Ye sahi aur kaafi fast hai, par teen bit operations ke kaam ke liye zyada lines hain.

### Optimal

1 ko width `j - i + 1` se shift karke 1 ghatao, itne ones milte hain, phir unhe `i` left shift karo. Ye mask theek field ko dhakta hai. `old AND NOT mask` field khaali karta hai aur baaki rakhta hai. Phir `i` shift kiya plan OR karo. Width 31 ho sakti hai, isliye shift 64-bit type me karo.

## Code likho

Input padho, `putDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-meal-pass-days-overwri-run]]

Time complexity O(1) a case hai aur extra space O(1) hai.

Aam galti: pehle saaf kiye bina OR karna. Tab field ke purane ones bach jaate hain.

**Bits ki field overwrite karni ho to pehle saaf karo, phir naya value OR karo.**
