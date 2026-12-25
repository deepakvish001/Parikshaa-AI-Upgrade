## Samasya

**Tree ke khule pieces ki ginti ka variance, ek prime ke modulo me, nikalo.**

```text
Input                Output
5                    748683265
100 100 50 100 100
1 2 3 4
```

Sirf station 3 uncertain hai, to X barabar chance se 1 ya 2 hai, aur variance 1/4 hai.

## Samasya samjho

- `p[i]` station `i` ke khule rehne ka percent chance hai.
- Track tabhi chalta hai jab uske dono sire khule hon.
- X khule stations ke groups ginta hai, stations nahi.

> **Note:** Fraction ko modulo 998244353 me ek number ki tarah print karte hain. 100 se divide karna matlab 100 ke inverse se multiply karna.

## Hal tak pahuncho

### Example 1: ek track par do stations

Dono 1/2 chance se khule hain. X tabhi 0 hai jab dono band hon, chance 1/4, warna 1. To E[X] = 3/4 aur E[X^2] = 3/4. Variance 3/4 - 9/16 = 3/16. Formula se: do stations 1/4 + 1/4 dete hain, track 3/16, station-track links -2 · 1/4, total 3/16.

**Kyun ye example?** Itna chhota hai ki har outcome haath se check ho jaaye, aur track pair ke alawa baaki saare terms aate hain.

### Brute force

Khule stations ke saare 2^n sets try karo aur X aur X^2 ka average lo. 80000 stations par ye kabhi khatam nahi hoga.

### Optimal

Forest me (vertices - edges) pieces hote hain, to X = sum V(i) minus sum T(e), jahan khule station ka V 1 hai aur T(e) = V(u)V(v). Sum ka variance saare ordered pairs ke covariance ka jod hai. Bina common station wali cheezein independent hain, to 0 deti hain. Bacha: har station khud ke saath, har track khud ke saath, station apne tracks ke saath, aur station v par milne wale tracks ke pairs. Aakhri wala pv(1-pv) pu pw hai, aur alag siron par pu pw ka jod (sum)^2 minus squares ka sum hai. To har station ek step me ho jata hai.

## Code likho

Input padho, `pieceVariance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-broken-track-pieces-vari-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf alag alag variances jodna. Wo independent cheezon ke liye sahi hai, aur station share karne wale tracks independent nahi.

**Ginti ka variance = un pairs ke covariance jo sach me ek dusre par depend karte hain.**
