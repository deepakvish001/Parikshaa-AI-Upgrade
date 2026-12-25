## Samasya

**Har din ek round ya aaram chuno taaki kamai sabse zyada ho.**

```text
Input         Output
5             41
3 4 2 5 1
10 2 3 30 4
```

Din 1 par parcel, din 2-3 aaram, din 4 par parcel aur din 5 par letter se 10 + 30 + 1 = 41 banta hai, baaki har plan se zyada.

## Samasya samjho

- Din me zyada se zyada ek round.
- Parcel round se pehle ke do din khaali hone chahiye.
- Pehle din se pehle ke din khaali hain.

> **Note:** Kamai kabhi negative nahi hoti, isliye aaram sirf parcel ki taiyaari ke liye hi letter round se behtar hai.

## Hal tak pahuncho

### Example 1: chaar din ka plan

Letters 2 2 2 2 aur parcels 0 0 0 9 lo. Har din letter karne par 8 milta hai. Din 2 aur 3 aaram karke din 4 par parcel aur din 1 par letter se 2 + 9 = 11 milta hai. Jawab 11 hai.

**Kyun ye example?** Dikhta hai ki do din chhodna fayda de sakta hai.

### Brute force

Recursion likho: har din aaram, letter, aur allowed ho to parcel try karo. Din me teen tak branches, bade n par namumkin. Din aur khaali dino ki ginti par memo karne se ye linear ho jaata hai.

### Optimal

best(i) pehle i dino ki sabse badi kamai hai. Din i par letter ho to best(i-1) me jodo. Din i par parcel ho to din i-1 aur i-2 khaali hain, to best(i-3) me jodo. Aaram letter round se kabhi behtar nahi. Table din 1 se bharo, phir dekho ki sirf aakhri teen values padhi jaati hain, to teen variables rakho.

## Code likho

Input padho, `bestPay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:courier-heavy-round-two-rest-d-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: parcel ke liye best(i-2) lena, jisse sirf ek din khaali hota hai.

**Pichhle kuch dino ka niyam recurrence me peechhe ki chhalaang ban jaata hai.**
