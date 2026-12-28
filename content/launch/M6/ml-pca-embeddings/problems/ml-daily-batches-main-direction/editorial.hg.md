## Samasya

**Sirf ek count, ek mean aur ek chhoti table rakho, aur phir bhi ab tak ki saari rows ki mukhya direction batao.**

```text
Input   Output
1       1.000000 0.707107 0.707107
2 2     0.888364 0.983954 0.178425
2       3.333333 3.000000
1 2
3 4
1
6 3
```

Din 2 par ek hi row hai, isliye uski apni table 0 hai. Saara badlaav means ke gap (4, 0) se aata hai.

## Samasya samjho

- `day` mein sirf nayi rows hain; purani ja chuki hain.
- `S` mein sums hain, averages nahi, isliye n se divide karna zaroori nahi. Share dono tarah se wahi rehta hai.
- Sign ka niyam sabse badi absolute value wali entry ko dekhta hai.

> **Note:** `S` ka size nahi badhta. Das lakh rows ke baad bhi wo d by d hi hai.

## Hal tak pahuncho

### Example 1: ek ilaake ke do din

Din 1 mein 1, 3 hain: n = 2, mean 2, S = 2. Din 2 mein 8, 10 hain: apna mean 9, apna S = 2. Gap 7 hai aur factor 2 * 2 / 4 = 1, isliye S = 2 + 2 + 49 = 53. Naya mean 5.5 hai. Seedhe ginne par: 20.25 + 6.25 + 6.25 + 20.25 = 53.

**Kyun ye example?** Zyada spread dinon ke beech hai, aur use sirf gap wala tukda dekhta hai.

### Brute force

Har row rakho aur har raat shuru se gino. Memory badhti hi jaati hai, aur 400 raaton mein pehli rows 400 baar padhi jaati hain.

### Optimal

Din ko uske apne mean se centre karo aur uski table jodo. Purani rows ek hi fixed step se saajhe mean par khisakti hain, nayi rows bhi. Har group ke andar centred values ka sum 0 hai, isliye cross terms mit jaate hain aur sirf gap ke products ka ek multiple bachta hai. Phir chhoti table ka top eigenvector lo.

## Code likho

Input padho, `add_day` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b * d^2 + d^3) a day hai aur extra space O(d^2) hai.

Aam galti: Products ke raw sums rakhna aur ant mein mean wala hissa ghatana. Demand 90,000 ke paas ho aur badlaav 0.02 ka, to kaam ke digits rounding mein kho jaate hain.

**Do groups exact tab milte hain jab unke means ke gap ka hisaab bhi joda jaaye.**
