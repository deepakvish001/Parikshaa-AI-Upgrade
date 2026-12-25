## Samasya

**Har din protein range wale 1 kg mix ka sabse chhota daam, bonus ghata kar, batao.**

```text
Input    Output
3 3      2 1
0 10     8 1
4 2      -5 1
10 20
0 10 0
6 7 0
2 3 3
```

Grains points (0, 10), (4, 2) aur (10, 20) hain. Din 2 ko protein 6 ya 7 chahiye. (4, 2) se (10, 20) wali line par daam har unit par 3 badhta hai, to protein 6 ka daam 8 hai.

## Samasya samjho

- Mix use kiye grains ke beech ka ek point hota hai.
- Bonus `s` har unit protein par cost ko `s` kam karta hai.
- Jawab ek exact fraction hai.

> **Note:** Sabse kam daam ke liye do se zyada grains ka mix kabhi nahi chahiye.

## Hal tak pahuncho

### Example 1: ek grain jo kabhi khareedne layak nahi

Grains (0, 0), (5, 100) aur (10, 10) lo. Grain 1 aur grain 3 ka aadha aadha protein 5 ko 5 ke daam me deta hai, 100 se bahut kam. To beech wala grain kabhi use nahi hota.

**Kyun ye example?** Isse dikhta hai ki points ki sirf neeche wali outline matter karti hai.

### Brute force

Har din grains ke saare pairs try karo. Sabse bade size par ye karib 10^15 steps hain.

### Optimal

Har protein value ka sabse sasta daam points ka lower convex hull hai. Cost wahi daam minus `s · t` hai, jo ab bhi convex shape hai. Wo tab tak girta hai jab tak edge ka slope `s` se kam hai, to pehla edge binary search karo jiska slope kam se kam `s` ho. Phir us corner ko range ke sabse paas wale protein par le jao, aur integers me us edge par interpolate karo.

## Code likho

Input padho, `cheapestMix` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:calf-grain-mix-with-bonus-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: protein sirf daam dekh kar chunna aur bonus aakhir me ghatana.

**Do numbers ke mixtures convex hull par rehte hain, aur linear bonus bas doosra corner chunta hai.**
