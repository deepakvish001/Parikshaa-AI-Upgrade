## Samasya

**Chapters ko aise blocks me kaatne ke tareeke gino jinke page totals kabhi kam na hon.**

```text
Input     Output
4         5
2 1 3 4
```

Sahi cuttings ke page totals [10], [2,8], [3,7], [3,3,4] aur [2,4,4] hain. Kul 5.

## Samasya samjho

- Volume padosi chapters ka ek block hai.
- Niyam ke liye volume ka sirf page total maayne rakhta hai.
- Padosi barabar totals allowed hain.

> **Note:** Niyam sirf padosi volumes ko milaata hai, to state me aakhri volume kaafi hai, usse purana kuch nahi.

## Hal tak pahuncho

### Example 1: teen barabar chapters

Chapters 2, 2, 2 lo. 6 pages ka ek volume chalta hai. 2 phir 4 wala cut chalta hai. 4 phir 2 nahi chalta. 2 ke teen volumes chalte hain. To 3 tareeke.

**Kyun ye example?** Isse dikhta hai ki barabar padosi allowed hain aur baad wala patla volume nahi.

### Brute force

Cut ki jagahon ka har set try karo aur totals check karo. 2 ki power n - 1 sets hain, jo 2000 chapters ke liye namumkin hai.

### Optimal

`dp[j][i]` un tareekon ki ginti ho jinme aakhri volume chapters `j + 1` se `i` hai. Usse pehle wala volume chapters `k + 1` se `j` hai aur wo zyada bhaari nahi ho sakta, to running sums `S` se `S[k] >= 2 * S[j] - S[i]` chahiye. Fix `j` par `i` badhne se daayan hissa chhota hota hai, to valid `k` ek suffix hai jo sirf badhta hai. Pointer ko `j` se neeche le jao aur guzarte hue `dp[k][j]` jodo. Har `j` ki keemat O(n) hai. Jawab `dp[j][n]` ka jod hai.

## Code likho

Input padho, `countSplits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:binding-volumes-never-thinner-run]]

Time complexity O(n · n) hai aur extra space O(n · n) hai.

Aam galti: har end position par sirf ek best count rakhna, ya strict comparison lagana.

**Aage badhne par allowed pichhli states sirf badhti hon, to pointer aur running sum rakho.**
