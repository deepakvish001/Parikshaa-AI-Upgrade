## Samasya

**Wo kam se kam fees batao jo budget list `a` ko list `b` bana de.**

```text
Input             Output
4 3 50            60
100 900 300 500
110 300 500
```

100 ko 110 karna 10 ka hai. 900 wale din ka koi jodidaar nahi, to use 50 me hata do. Kul 60.

## Samasya samjho

- Badlav ki fees dono budgets ka antar hai.
- Hatana aur jodna `f` ke hain, budget jo bhi ho.
- Din apne kram me rehte hain.

> **Note:** Jod 32-bit ki seema paar kar sakta hai, isliye 64-bit type lo.

## Hal tak pahuncho

### Example 1: ek badlav jo bahut mehenga hai

`f` 3 lo, list `a` 20, 50 aur list `b` 21, 90. 20 ko 21 karo, fees 1. 50 ko 90 karna 40 ka hai, par 50 hata kar 90 jodna 6 ka hai. Kul 7.

**Kyun ye example?** Isse dikhta hai ki do tay chaalein ek badlav se sasti ho sakti hain.

### Brute force

Har kadam par badlo, hatao, jodo teeno aazmao. Dono lists me 1000 din hon to raaste exponential badhte hain.

### Optimal

State ye hai ki `a` aur `b` ke kitne din ho chuke. Aakhri chaal teen me se ek hai, to sabse sasta lo: diagonal cell plus antar, upar wala cell plus `f`, ya baayan cell plus `f`. Kinare `f` ke multiples hain. Ek pichhli row kaafi hai.

## Code likho

Input padho, `reworkCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trip-plan-rework-least-money-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: har chaal ko 1 maan kar guna karna, jisse asli values nazarandaaz ho jaati hain.

**Chaalon ke daam alag hon to wahi table rakho aur har teer par uska daam likho.**
