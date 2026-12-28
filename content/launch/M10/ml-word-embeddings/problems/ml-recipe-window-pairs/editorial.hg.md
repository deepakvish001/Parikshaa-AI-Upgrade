## Samasya

**Aam shabdon ki copies unke draws se hatao, phir jo bacha usme har shabd ko uske paas ke padosiyon ke saath likho.**

```text
Input                                Output
1                                    6 7:2 2:7 2:7 7:2 7:5 5:7
1 0.15 1
5 7 2 7 5 7
0.2000 0.5000 0.1000 0.7000 0.9000
```

Sirf aakhri 7 hatta hai, aur bache chaar shabdon mein teen padosi rishte hain, har ek dono taraf se likha: 6 jode.

## Samasya samjho

- Share case ke saare sentences par gina jaata hai, kuch bhi hatane se pehle.
- Ek shabd ki do copies ka chance ek hi hai par draw alag, isliye ek reh sakti hai aur doosri ja sakti hai.
- Joda aur uska ulta dono likhe jaate hain, kyunki har shabd ek baar centre banta hai.

> **Note:** Kam aane wale shabd ka share `a` se kam hota hai, isliye uska chance 1 hai aur wo hamesha rehta hai.

## Hal tak pahuncho

### Example 1: ek line jisme ek shabd do baar hai

Shabd 5 5 8 6, a = 0.32, window 1. Shabd 5 ka share 0.5 aur chance 0.8 hai. Baaki ka share 0.25 hai, isliye unka chance 1 hai. Draws 0.9, 0.4, 0.99, 0.5 hain. Pehla 5 hatta hai, aur 5 8 6 bachta hai. Jode 5:8, 8:5, 8:6, 6:8 hain.

**Kyun ye example?** Shabd 8 ka draw bahut bada hai phir bhi wo rehta hai, kyunki uska chance 1 par ruka hai.

### Brute force

Har jagah ke liye shabd dobara gino, aur sentence ki har do jagah ko milao. Ek sentence mein 8000 shabd hon to ye 64 million comparisons hain.

### Optimal

Ek hi baar mein saare shabd gino aur total se bhaag do. Har sentence mein wo shabd rakho jinka draw chance se kam hai. Uske baad hi window ko chhoti list par chalao. Left sira shuruaat par aur right sira aakhri shabd par kat jaata hai. Har centre zyada se zyada 10 steps karta hai.

## Code likho

Input padho, `training_pairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n w) hai aur extra space O(n w) hai.

Aam galti: Window ko purane sentence par chalana aur hataye shabd chhod dena. Tab hataya shabd bhi jagah leta hai, aur jode kho jaate hain.

**Pehle chhaanto, paas lao, aur tabhi padosi dekho.**
