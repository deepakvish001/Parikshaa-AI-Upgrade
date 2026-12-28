## Samasya

**Us tool ko theek karo jo wo batch dhoondhta hai jiska loss lagataar trend se upar rehta hai.**

```text
Input             Output
1                 2 6 6 2.00000000
8 7 3 1
4 4 7 4 4 7 4 4
```

Teen slots ke saath dono spikes slot 2 mein girte hain. Do slots ke saath wo alag alag slots mein girte hain aur unke median ek doosre ko kaat dete hain.

## Samasya samjho

- Epoch mein utne hi slots hain jitne batches, aur chhota aakhri batch bhi unmein se ek hai.
- Trend un steps ka mean hai jo sach mein us step ke aas paas hain.
- Median aisa slot maangta hai jo zyada epochs mein uncha ho, ek baar nahi.

> **Note:** Agar data har epoch mein naye sire se shuffle hota, to slot mein har baar alag recordings hoti aur is tarah modne ka koi matlab na hota.

## Hal tak pahuncho

### Example 1: paanch recordings ka chhota set

Paanch recordings, ek baar mein 2: slots 0, 1, 2. Losses 2, 2, 5, 2, 2, 5 aur w = 1. Step 2 par trend 3 hai aur step 5 par 3.5. Slot 2 ke excess 2 aur 1.5 hain: score 1.75.

**Kyun ye example?** Aakhri step ka sirf ek padosi hai, isliye uska trend do losses ka mean hai.

### Brute force

Har window ko shuru se jodo. 50,000 steps aur 1001 ki window par plain Python mein ye 50 million jod hain.

### Optimal

Do galtiyan. Slots ki ginti neeche round hoti thi, isliye har epoch mein fold ek step khisakta tha; upar round karo. Aur `np.convolve` mode `same` ke saath dono siron ke baahar zero rakhta hai par poori chaudai se hi divide karta hai, isliye siron ke steps unche lagte the. Har sum running sum se lo aur andar ke losses ki ginti se divide karo.

## Code likho

Input padho, `steady_spot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T log T) hai aur extra space O(T) hai.

Aam galti: Sirf poore divide hone wale sizes aur lambe logs par test karna. Dono galtiyan wahin chhup jaati hain.

**Asli period se modo, aur jo steps hain hi nahi unhe zero mat gino.**
