## Samasya

**Patient ke saare cards ke baad bimaari ka chance nikalo, aur agla card positive aane ka chance bhi.**

```text
Input            Output
1                0.155172414 0.224137931
3 0.02 0.9 0.1   0.623076923 0.598461538
1 2 2            0.020000000 0.116000000
1 2 1
```

Do positive cards ke baad bimaar wali kahani 0.02 · 0.81 = 0.0162 hai aur healthy wali 0.98 · 0.01 = 0.0098. Bimaari ka chance 0.0162 / 0.026 = 0.623, aur agla card 0.623 · 0.9 + 0.377 · 0.1 = 0.598 chance se positive hai.

## Samasya samjho

- Cards ka order matter nahi karta, sirf ye ki kitne positive the.
- Negative card bhi saboot hai.
- Agla card pakka sahi nahi hota, isliye uska chance `wrong` aur `hit` ke beech rehta hai.

> **Note:** Cards ko order karne ke tareeke dono kahaniyon mein barabar hain, isliye wo cut jaate hain.

## Hal tak pahuncho

### Example 1: teen cards wala patient

Prior 0.2, hit 0.8, wrong 0.4 lo, do positive aur ek negative. Odds 0.25 se shuru hote hain. Dono positives 2 se multiply karte hain: 1. Negative 0.2 / 0.6 se multiply karta hai: 1/3. Chance 0.25 hai.

**Kyun ye example?** Isse dikhta hai ki ek negative card do positives ka zyada asar wapas le leta hai.

### Brute force

Har card ko dono kahaniyon mein exact fractions se multiply karo. Das lakh cards par whole numbers mein lakhon digits aa jaate hain.

### Optimal

Sirf dono kahaniyon ka ratio matter karta hai. Uska log prior ke log odds se shuru hota hai aur har tarah ka card ek fixed maatra jodta hai, isliye ginti se hi sum mil jaata hai. Chance `1 / (1 + exp(-L))` hai; phir usse `hit` aur `wrong` ko mila do.

## Code likho

Input padho, `after_cards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Seedhe floats multiply karna. Kuch sau cards ke baad dono kahaniyan 0 ho jaati hain aur jawab `nan` aata hai.

**Saboot ko logs mein jodo, aur chance sirf ant mein banao.**
