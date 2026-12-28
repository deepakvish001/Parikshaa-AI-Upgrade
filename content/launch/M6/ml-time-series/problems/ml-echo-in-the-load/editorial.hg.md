## Samasya

**Naapo ki series apne hi beete hue se kitni milti hai, wo wazan nikalo jo ise samjhayein, aur unse aage badho.**

```text
Input       Output
1           0.400000 -0.100000
5 2 2       0.523810 -0.309524
1 2 3 4 5   3.738095 2.767574
```

Ek ghante par goonj 0.4 aur do ghante par -0.1 hai. Wazan 0.523810 aur -0.309524 goonj jaise nahi hain, kyunki do ghante pehle wala ghanta beech wale ghante ke zariye bhi asar karta hai.

## Samasya samjho

- Ek hi mean aur ek hi neeche wala sum har khisak ke kaam aata hai.
- Sabse paas wala ghanta pehle wazan ke saath jaata hai.
- Baad ke forecasts pehle walon par khade hain aur mean ki taraf lautte hain.

> **Note:** Barabar loads ki jaanch sabse chhoti aur sabse badi value se karo. Das baar 0.1 ka mean aakhri digit mein 0.1 se alag ho sakta hai, aur tab neeche wala sum bahut chhota hota hai par 0 nahi.

## Hal tak pahuncho

### Example 1: pankha chalu aur band

Loads 2, 4, 6, 4, 4, order 1. Mean 4 hai aur dooriyan -2, 0, 2, 0, 0, jinke squares ka sum 8 hai. Padosiyon ke saare products 0 hain, isliye r1 aur wazan 0 hain aur har forecast 4 hai.

**Kyun ye example?** Loads barabar nahi hain, phir bhi ek ghante par koi goonj nahi. Tab sabse achha andaaza mean hai.

### Brute force

Seedhe loops 1000 tak khisakon mein har ek ke liye `n` products jodte hain. 100,000 loads par ye lagbhag 100 million products hain, plain Python ke liye bahut dheema.

### Optimal

Mean ek baar ghatao. Khisak `k` ka sum, pehli `k` values ke bina array aur aakhri `k` ke bina array ka dot product hai. Matrix mein row `k` aur column `j` ka entry sirf unki doori par nirbhar hai, isliye dooriyon ki table se goonj ko index karo. Ek baar hal karo. Phir dooriyan ek array mein rakho aur har forecast ko aakhri `order` ke saath dot product banne do.

## Code likho

Input padho, `echo_forecast` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n p + p^3) hai aur extra space O(n + p^2) hai.

Aam galti: Har upar wale sum ko uske apne terms ki ginti se divide karna. Tab lambi khisak ki goonj badh jaati hai, aur equations bhaagte hue forecasts bhi de sakti hain.

**Goonj batati hai ki ghante kitne milte hain; kaunsa ghanta kaam karta hai, ye sirf equations batati hain.**
