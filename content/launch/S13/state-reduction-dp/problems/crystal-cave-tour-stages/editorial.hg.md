## Samasya

**Path ko aise stages me kaato jinke numbers kabhi na girein, aur unke ant ke stalls se sabse zyada kamao.**

```text
Input     Output
4         12
2 1 4 5
5 3 6 1
```

Stage 2, phir 1 aur 4 saath, phir 5: numbers 2, 5, 5. Kamai 5 + 6 + 1 = 12.

## Samasya samjho

- Stage ka number uske metres ka OR hai.
- Rule sirf pados ke stages ko compare karta hai.
- Metre `n` ka stall hamesha kamata hai.

> **Note:** Abhi zyada paisa matlab bada aakhri number ho sakta hai, aur wo baad me mehenga pad sakta hai.

## Hal tak pahuncho

### Example 1: paisa ya azaadi

Crystals 2, 1, 4, 4 aur sales 5, 3, 6, 1 lo. Metre 3 par khatam hone ka sabse ameer tareeka [2] aur [1, 4] hai, 11 ke saath aur number 5. Par tab metre 4 ka number 4 chhota pad jaata hai. Plan [2, 1], [4], [4] ke paas metre 3 par sirf 9 hai, aur ant me 10. Wahi best hai.

**Kyun ye example?** Har metre ke liye ek best plan kaafi nahi hai.

### Brute force

Har end ke liye har start try karo. Ye karib 2.5 · 10^9 pairs hain.

### Optimal

End `i` fix karo aur start ko left le jao. Number me bits sirf judte hain, to wo zyada se zyada 13 values leta hai. State `(i, number)` hai, kul das lakh se kam. Ek number dene wale cuts ek block `low..high` hain. Ab states ko number se, phir `i` se lo. `best[i]` me sirf wo plans hain jinka number kaafi chhota hai, to state ko `best[low..high]` ka maximum chahiye. Same number aur same `low` ke liye `i` ke saath `high` sirf badhta hai. Running maximum kaafi hai, aur uska har step ek pair (start, number) ka hai, to total states me linear hai.

## Code likho

Input padho, `bestTour` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crystal-cave-tour-stages-run]]

Time complexity O(n · B), B is the number of kinds hai aur extra space O(n · B) hai.

Aam galti: har metre ke liye sirf sabse ameer plan rakhna.

**States ko usi cheez se sort karo jise rule compare karta hai, aur rule gayab ho jaata hai.**
