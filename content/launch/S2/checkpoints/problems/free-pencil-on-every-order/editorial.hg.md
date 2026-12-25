## Samasya

**Saare orders me paise wali pencils ka total nikaalo.**

```text
Input     Output
4 3       17
8 4 2 7
```

`k = 3` hai to group me 4 pencils hain. 8 wale order me do groups hain, to 6 ke paise lagte hain. 4 wale me 3 ke, 2 wale me 2 ke, aur 7 wale order me ek group hai, to 6 ke. Jod 17 hai.

## Samasya samjho

- `k` batata hai ki free pencil se pehle kitni pencils ke paise lagte hain.
- Har order alag se gina jaata hai.
- Output pencils ki ginti hai, paise nahi.

> **Note:** Har naye order ke saath offer dobara shuru hota hai.

## Hal tak pahuncho

### Example 1: do orders aur do wala offer

`k = 2` aur 5 aur 4 pencils ke orders lo. Group me 3 pencils hain. 5 wale order me ek poora group hai, to 4 ke paise. 4 wale me bhi ek group hai, to 3 ke paise. Total 7. Agar orders jod do, to 9 pencils me teen groups bante hain aur sirf 6 ke paise lagte.

**Kyun ye example?** Isse dikhta hai ki orders ko ek ek karke dekhna kyu zaroori hai.

### Brute force

Pencils ek ek karke do aur har free pencil ke baad streak reset karo. Har pencil par ek step lagta hai, yahan sau crore steps tak.

### Optimal

Ek order me `k + 1` pencils ka har poora group ek free pencil deta hai. To free pencils `x // (k + 1)` hain. Ek chhota function likho jo `x - x // (k + 1)` lautaye, use har order ke liye call karo aur jodo. Har order par bas ek step.

## Code likho

Input padho, `totalPaid` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:free-pencil-on-every-order-run]]

Time complexity O(q) hai aur extra space O(1) besides the input hai.

Aam galti: `k + 1` ki jagah `k` se divide karna. Free pencil bhi group ka hissa hai.

**`k` paid ke baad ek free ho to group `k + 1` ka banta hai.**
