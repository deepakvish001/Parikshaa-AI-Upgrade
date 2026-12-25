## Samasya

**Matkon ko do hisson me baanto taaki dono gcd me se chhota zyada se zyada ho.**

```text
Input         Output
4             6
12 35 18 70
```

Pehle matke me 12 hai, to uski karchhi 1, 2, 3, 4, 6 ya 12 hai. 12 ke saath 35, 18 aur 70 doosri taraf jaate hain, gcd 1. 6 ke saath sirf 35 aur 70, gcd 35, aur min(6, 35) = 6.

## Samasya samjho

- Caravan ki sabse badi sahi karchhi uske matkon ka gcd hai.
- Agar ek karchhi g saare matkon ko divide kare, to koi bhi split kam se kam g deta hai.
- Values 10^12 tak jaati hain.

> **Note:** Dono caravans ek jaise hain, to matka 1 pehle me rakha ja sakta hai.

## Hal tak pahuncho

### Example 1: power ka hissa

Matke 16, 4, 27, 81. g = 4 ke liye 27 aur 81 me 2 ke factors kam hain, unka gcd 27 hai, to 4 milta hai. g = 8 ke liye matka 4 bhi doosri taraf jaata hai, aur gcd 1 ho jaata hai.

**Kyun ye example?** Yahan poori power 16 buri choice hai, to saare exponents dekhne padte hain.

### Brute force

2^(n-1) splits hain. Sirf matka 1 ke divisors try karke har ek ke liye saare matke padhna bhi 6720 · 60000 steps hai.

### Optimal

g fix karo, a_1 ka ek divisor. Jin matkon ko g divide nahi karta unhe jaana hi hai. Baaki ruk sakte hain, kyunki unse sirf fayda hai. g = p^t · q^u · ... ke liye matka tab jaata hai jab usme p ke t se kam factors hon, ya q ke u se kam, aur aise hi. Union ka gcd, gcds ka gcd hai. To a_1 ke har prime p ke liye matkon ko p ke factors ki ginti se baanto aur chalte hue gcd lo. Divisors prime-prime karke banao aur merge karo.

## Code likho

Input padho, `bestLadles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-ladles-for-the-oil-jars-run]]

Time complexity O(sqrt(a_1) + n · w · log + D · w · log), w primes and D divisors of a_1 hai aur extra space O(n + D) hai.

Aam galti: wo case bhoolna jisme koi matka majboor nahi. Tab saare matkon ka gcd is case ka jawab hai.

**Jab ek choice baaki sab tay kar de, to majboor set ko thode taiyaar tukdon se likho.**
