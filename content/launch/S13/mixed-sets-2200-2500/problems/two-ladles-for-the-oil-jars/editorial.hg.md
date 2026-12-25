## Samasya

**a_1 ke har divisor g ke liye doosre caravan ka sabse bada mumkin gcd nikaalo, aur inhe jodo.**

```text
Input         Output
4             240
12 63 28 72
```

12 ke divisors 1, 2, 3, 4, 6 aur 12 hain. Matka 63 odd hai aur matke 28 me 3 ka factor nahi hai. To F, g = 1 ke liye 72, 2 aur 4 ke liye 63, 3 ke liye 28, aur 6 aur 12 ke liye gcd(63, 28) = 7 hai. Sum 240 hai.

## Samasya samjho

- Caravan ki sabse achhi karchhi uske matkon ka gcd hai.
- Jin matkon ko g divide nahi karta wo doosre caravan me majboor hain. Koi aur matka wahan gcd ko sirf chhota kar sakta hai.
- a_1 ke 103680 divisors ho sakte hain, aur sum 64 bits se bada ho sakta hai.

> **Note:** Agar g saare matkon ko divide kare to koi majboor nahi hai, par doosre caravan ko phir bhi ek matka chahiye.

## Hal tak pahuncho

### Example 1: power ka hissa

Matke 9, 3, 6, 54, 10. g = 3 ke liye sirf matka 10 majboor hai, to F = 10. g = 9 ke liye matke 3 aur 6 bhi majboor hain, to F = 1. g = 1 ke liye sabse bhara matka akela jaata hai, F = 54. Sum 65 hai.

**Kyun ye example?** Matke 3 aur 6 me prime 3 hai, par g = 9 ke liye kaafi baar nahi.

### Brute force

2^(n-1) splits hain. Har g ke liye matke padhna bhi 103680 · 40000 steps hai. a_1 ke saath gcd se groups banane se fayda nahi: 40000 groups ho sakte hain.

### Optimal

g = p^t · q^u · ... ke liye matka tab majboor hai jab usme p ke t se kam factors hon, ya q ke u se kam, aur aise hi. Union ka gcd, gcds ka gcd hai. To a_1 ke har prime p ke liye matkon ko p ke factors ki ginti se boxes me daalo aur chalte hue gcd lo. Phir divisors prime-prime karke banao, har ek ke liye ek gcd.

## Code likho

Input padho, `bestLadles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-ladles-for-the-oil-jars-run]]

Time complexity O(n · w · log a + D · log a), w primes and D divisors of a_1 hai aur extra space O(n + D) hai.

Aam galti: jab g sabko divide kare tab matka 1 ko bhi ginna. Sahi value a_2 se a_n tak ka maximum hai.

**Jab ek choice baaki sab tay kar de, to majboor set ko thode taiyaar tukdon se likho.**
