## Samasya

**Sabse achhe calling kram ke saath wo paise batao jo naav pakka dhoondh lete hain.**

```text
Input   Output
3       5
3 1 4
```

Fees 3, 1, 4 hain. Pehle naav 2 call karne par baaki dono taraf ek ek naav bachti hai. Buri taraf naav 3 hai jo 4 leti hai, to total 1 + 4 = 5. Naav 1 ya 3 se shuru karna mehenga hai.

## Samasya samjho

- Har call ka paisa lagta hai, aakhri safal call ka bhi.
- Agli call pehle ke jawab par tikki hai.
- "Pakka kaafi" ka matlab buoy ki sabse buri jagah ke liye bhi kaafi.

> **Note:** Calls tum chunte ho, par buoy wahan hota hai jahan tumhe sabse zyada mehenga pade.

## Hal tak pahuncho

### Example 1: ek mehengi naav jise jaldi call nahi karna

Fees 2, 9, 2 lo. Pehle naav 2 call karne ka kharch 9, phir 2 aur tak, total 11. Pehle naav 1 call karne ka 2, phir naav 2 aur 3 bachti hain. Naav 3 ka 2, aur zaroorat ho to naav 2 ka 9. Buri raah 2 + 2 + 9 = 13. To pehle naav 2, 11 ke saath, sabse achha hai.

**Kyun ye example?** Isse dikhta hai ki sabse sasti ya sabse mehengi naav hamesha sahi pehli call nahi.

### Brute force

Har mumkin calling plan banao aur har ka sabse mehenga raasta nikaalo. Plans Catalan numbers ki tarah badhte hain, 250 naavon ke liye namumkin.

### Optimal

Har jawab ke baad numbers ka ek lagatar range bachta hai. Range `i..j` me pehle `k` call karne par `f[k]` lagta hai, aur phir buoy left ya right hisse me hai. Worst case `f[k]` plus dono kharch me se bada hai. Saare `k` par sabse chhota lo, khali range ka kharch 0. Chhoti range pehle bharo.

## Code likho

Input padho, `worstFee` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:harbour-radio-fee-worst-case-run]]

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: binary search ki tarah hamesha beech wali naav call karna; alag alag fees sabse achhi jagah badal deti hain.

**Jab chunav tumhara ho aur jawab tumhare khilaaf, to maximum ka minimum lo.**
