## Samasya

**Har din ka number nikaalo, jahan follow-ups ka jod apni parity se badalta hai.**

```text
Input     Output
4 1       1 1 4 9 60
1 1 1 1
1 2 3 4
```

Din 1 ka jod 1 hai, odd, to 1·1. Din 2 ka jod 2 hai aur usme 2 judta hai. Din 3 aur 4 ke jod 6 aur 15 hain aur 9 aur 60 dete hain.

## Samasya samjho

- `r` ki parity modulo p lene ke baad padhi jaati hai.
- Har pichhla din, din 0 bhi, asar kar sakta hai.
- Niyam ki wajah se `f` pichhli values me linear nahi hai.

> **Note:** Niyam na hota to ek series inverse se sab mil jaata. Niyam ke saath aisa formula nahi hai.

## Hal tak pahuncho

### Example 1: teen din

`f0 = 2`, saare `g = 1` aur `e = 3 3 3` lo. Din 1 par r = 2, to 5. Din 2 par r = 7, odd, to 21. Din 3 par r = 28, even, to 31.

**Kyun ye example?** Niyam ki dono branches dikhti hain, aur ye bhi ki har value agle jod me jaati hai.

### Brute force

Har din saare pichhle din dobara jodo. 60000 dinon par ye karib 1.8 billion multiplications hai.

### Optimal

Dinon ki range ko halves me solve karo. Pehle left half poora karo. Uske din right half me theek apne `f` aur `g` ka product jodte hain, jo number theoretic transform se banta hai. Phir right half solve karo. Chhote block me andar ke pairs seedhe jodo; ab `r` poora hai, niyam lagao. Cost `O(n log² n)` hai.

## Code likho

Input padho, `wardCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-hospital-ward-parity-rou-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: modulo p lene se pehle parity padhna, ya series inverse aise lagana jaise niyam ho hi nahi.

**Jab term pehle ke poore terms par tika ho, to left half ka asar right half ko bhejo.**
