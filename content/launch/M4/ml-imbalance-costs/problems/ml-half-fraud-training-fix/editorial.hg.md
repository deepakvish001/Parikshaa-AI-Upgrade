## Samasya

**Kinds ke ek mix par seekhe chances ko doosre mix ke chances mein badlo.**

```text
Input           Output
1               0.692308 0.307692
2 2             0.900000 0.100000
0.5000 0.5000
0.9000 0.1000
0.2000 0.8000
0.5000 0.5000
```

Barabar training shares mein purana share dono kinds ke liye ek hi hai aur kat jaata hai, isliye starter ka program yahan sanyog se sahi hai.

## Samasya samjho

- `trained` wo mix hai jo model ne dekha, `real` wo jo use milta hai.
- Har row akele theek hoti hai aur uska jod phir se 1 hota hai.
- `K` 2 ho to do transfers ka fraud chance ke hisaab se kram wahi rehta hai.

> **Note:** Is niyam ko ek vaada chahiye: ek kind ka transfer training mein aur asli zindagi mein ek jaisa dikhta hai. Agar chor apna tareeka badal dein, to koi factor use theek nahi kar sakta.

## Hal tak pahuncho

### Example 1: ek transfer, 5 mein 1 fraud par trained

Training shares 0.8 aur 0.2 hain, asli 0.98 aur 0.02. Model kehta hai 0.4 sahi, 0.6 fraud. Factors 1.225 aur 0.1 hain, isliye row 0.49 aur 0.06 ban jaati hai. 0.55 se divide karke 0.891 aur 0.109.

**Kyun ye example?** Training mein shares barabar nahi hain, isliye purana share chhod dene par doosra jawab aata hai, 0.970 aur 0.030.

### Brute force

Har row mein har kind ko har kind se compare karo aur unke ratios ek ek karke theek karo. Ye sahi hai, par plain Python mein dheema.

### Optimal

Bayes ke niyam se chance yaani training share times likelihood, divided by row ka ek number. Isliye `chance / trained` us number tak likelihood hi hai. `real` se multiply karo aur har row ko uske jod se divide karo. Training share 0 wale kinds ko factor 0 do, aur jod 0 wali rows ko divide karne se pehle asli shares do.

## Code likho

Input padho, `real_life_chances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · K) hai aur extra space O(n · K) hai.

Aam galti: Sirf barabar shares wale model par test karna. Wahan chhoota hua division dikh hi nahi sakta.

**Purana share nikaalo, naya share daalo, aur row ka jod 1 karo.**
