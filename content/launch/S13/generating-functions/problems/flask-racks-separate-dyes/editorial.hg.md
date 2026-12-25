## Samasya

**Lines aur rings ko aise bharo ki padosi alag hon aur koi dye do racks me na aaye.**

```text
Input   Output
2 5     240
1 2
1 3
```

Chhoti line ke 20 tareeke lo, phir 3 dyes bachte hain aur doosri line ke 12 tareeke dete hain.

## Samasya samjho

- `k` 10^18 tak ho sakta hai.
- Ek rack kam ya zyada dyes laga sakta hai, to doosron ke liye bache dyes tay nahi hain.
- Kul flasks zyada se zyada 100000 hain.

> **Note:** 3 ki ring ko hamesha teen dyes chahiye.

## Hal tak pahuncho

### Example 1: akeli 4 ki ring, k = 3

Groups me bantware: ek 2 groups wala (aamne-saamne ke flasks saath), do 3 groups wale, ek 4 groups wala. 3 dyes se 1 · 6 + 2 · 6 + 1 · 0 = 18 tareeke.

**Kyun ye example?** Ring ka formula bhi 2⁴ + 2 = 18 deta hai.

### Brute force

Flask by flask chalo aur tay karo ki wo kiska dye share karta hai. Bantwaron ki ginti kisi bhi power se tez badhti hai.

### Optimal

Dyes ko nahi, same dye ke groups ko dekho. Saare flasks ka bantwara har rack ka ek bantwara hai, aur groups ki ginti judti hai. Isliye bantwaron ki series guna hoti hain, divide and conquer se. Ant me t groups ko dyes k(k-1)...(k-t+1) tareekon se milte hain. Ek rack ke liye W(x) = s_j · x(x-1)...(x-j+1) ka sum, to W(x) / x! hai e^x guna s ki series ke coefficients. s ke liye e^(-x) se guna karo.

## Code likho

Input padho, `countPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flask-racks-separate-dyes-run]]

Time complexity O(N log² N), N is the number of flasks hai aur extra space O(N) hai.

Aam galti: ring ko a ki line minus a - 1 ki line maanna. Jab dono sire barabar hon, to a - 1 ki ring bachti hai.

**Jab hisse colours share na karein, to pehle colour groups gino aur colours ke naam ant me do.**
