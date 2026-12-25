## Samasya

**Naye points aate rahte hain, aur tumhe aakhri k points ka product batana hai.**

```text
Input   Output
7       12
+ 3     5
+ 4     0
? 2
+ 0
+ 5
? 1
? 3
```

Pehla sawaal 3 aur 4 dekhta hai, jawab 12. Phir miss aata hai, phir 5. Sirf aakhri throw ka jawab 5 hai, aur miss ko chhoone wala har lamba sawaal 0 deta hai.

## Samasya samjho

- `+ x` ek throw jodta hai aur kuch print nahi karta.
- `? k` sirf sabse naye `k` throws dekhta hai.
- Un `k` me ek bhi `0` ho to jawab `0` hai.

> **Note:** Products ki limit ka matlab hai ki aakhri miss ke baad ka running product hamesha fit hota hai.

## Hal tak pahuncho

### Example 1: beech me ek miss

2, 5, 3 jodo. Running products 1, 2, 10, 30 hain, aur aakhri 2 throws ka jawab 30 / 2 = 15 hai. Ab 0 jodo: list phir sirf 1 hai. 4 jodo: list 1, 4 hai. 1 poochho to 4, aur 2 poochho to 0.

**Kyun ye example?** Isme dono case dikhte hain: ek sawaal jo miss ke baad hi rehta hai, aur ek jo use paar karta hai.

### Brute force

Saare throws rakho aur har baar aakhri k multiply karo. 100000 lines aur bade k par ye arabon multiplication hain.

### Optimal

Aakhri k ka product matlab abhi ka running product, divided by k throws pehle wala. Zero division ko tod dega, par jo sawaal zero tak pahunchta hai uska jawab waise bhi 0 hai. Isliye zero aane par list saaf karke 1 se shuru karo. Tab list ki length aakhri miss ke baad ke throws se ek zyada hoti hai. k list ki length se chhota na ho to 0 print karo.

## Code likho

Input padho, `lastProduct` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-product-of-recent-numb-run]]

Time complexity O(1) per line, O(q) in all hai aur extra space O(q) hai.

Aam galti: zero ko running products ke andar rakhna. Aage ka har product 0 ho jaata hai, aur phir 0 se divide karte ho.

**Jab ek value aage ke saare prefixes bigaad de, to uske baad prefixes naye sire se shuru karo.**
