## Samasya

**Left/right ke aise chunav gino jinme tilt har step par B ke andar aur end me T ke andar rahe.**

```text
Input   Output
3 5 3   2
3 5 2
```

Wazan 3, 5, 2 ke saath achhe tareeke sirf left, right, left aur uska mirror hain.

## Samasya samjho

- Parcel ka kram tay hai, sirf hold chunna hai.
- `B` har pal par limit lagata hai, `T` sirf end par.
- Jawab 2^36 tak ja sakta hai, to 64 bit lo.

> **Note:** Wazan 10^12 tak hain, to tilt se index hone wali table namumkin hai.

## Hal tak pahuncho

### Example 1: ek khiski hui range

Pehla half kisi anjaan tilt d par khatam hota hai, aur B = 10, T = 2 hai. Doosra half +6, phir -9 hai. Uske point 6 aur -3 hain, to sabse ooncha 6, sabse neecha -3 aur end -3 hai. Chahiye d + 6 ≤ 10 aur d - 3 ≥ -10, to d, -7 se 4 tak. End niyam me d - 3, -2 se 2 tak, to d, 1 se 5 tak. Dono milakar d, 1 se 4 tak.

**Kyun ye example?** Isse dikhta hai ki doosre half ki saari sharten d ki ek range ban jaati hain.

### Brute force

Saare 2^36 tareekon par chalo, karib 69 billion, jo jaldi rukne par bhi bahut slow hai.

### Optimal

Parcel do halves me baanto. Pehle half ke har safe tareeke ka aakhri tilt likho aur list sort karo. Doosre half ke har tareeke ka sabse neecha point, sabse ooncha point aur end, 0 se shuru karke, track karo. Pehle tilt d par -B - low ≤ d ≤ B - high aur -T - end ≤ d ≤ T - end lagta hai. Us range ke entries do binary search se gino.

## Code likho

Input padho, `safeLoadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mail-ship-holds-within-tilt-run]]

Time complexity O(2^(n/2) · n) hai aur extra space O(2^(n/2)) hai.

Aam galti: doosre half ko aise check karna jaise wo tilt 0 se shuru hua ho.

**Doosre half par chalti limit bas uske shuru hone ki jagah ki ek range hai.**
