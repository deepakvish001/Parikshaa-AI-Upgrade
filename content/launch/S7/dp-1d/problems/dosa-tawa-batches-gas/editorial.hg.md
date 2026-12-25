## Samasya

**Line ko zyada se zyada k padosiyon ke batches me baanto taaki saaf karne ka time plus sabse dheeme times ka total sabse kam ho.**

```text
Input       Output
5 3 4       20
2 9 8 3 3
```

Orders 2, 9, 8 ek batch me 4 + 9 = 13 lete hain, aur 3, 3 doosre me 4 + 3 = 7. Total 20.

## Samasya samjho

- Batch line ka 1 se `k` orders wala hissa hai.
- Uska cost `c` plus sabse bada `t` hai.
- Line ka kram badal nahi sakta.

> **Note:** Har batch poora bharna hamesha best nahi, kyunki ek dheema order doosre dheeme ke saath share ho sakta hai.

## Hal tak pahuncho

### Example 1: do dheeme orders jo ek full batch me nahi aate

Times 1, 8, 8, k = 2, c = 1 lo. Full batches (1,8) aur (8): 9 + 9 = 18. Split (1) aur (8,8): 2 + 9 = 11.

**Kyun ye example?** Isse dikhta hai ki sizes chunne padte hain, tay nahi hote.

### Brute force

Pehle batch ka har size try karo, phir agle ka. Splits har order ke saath double hote hain, to sirf chhoti lines khatam hoti hain.

### Optimal

Aakhri batch me aakhri `s` orders hain, `s` 1 se `k` tak. Isliye `best[i]`, sabse chhota `best[i - s] + c + max` hai. `s` badhate jao aur har step ek naye time se max update karo. `k` 20 tak hai, to zyada se zyada do million steps.

## Code likho

Input padho, `leastMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dosa-tawa-batches-gas-run]]

Time complexity O(n · k) hai aur extra space O(n) hai.

Aam galti: har batch `k` tak bharna, ya `c` sirf ek baar jodna.

**Jab line groups me katti hai, to aakhri group chuno.**
