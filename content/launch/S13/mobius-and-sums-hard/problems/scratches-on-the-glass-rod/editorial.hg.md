## Samasya

**`n` rounds ke baad rod ke saare tukdon ki fineness jodo, modulo `998244353`.**

```text
Input   Output
7       424
```

Left half me nau tukde hain jinka sum 212 hai, aur right half uska mirror hai. Dono milakar 424.

## Samasya samjho

- Nishaan 0 aur 1 ke beech ke wo reduced fractions hain jinka denominator `n` se zyada nahi.
- Rod ke ends `0/1` aur `1/1` gine jaate hain.
- Jawab ek prime ke modulo hai, aur `n` us prime se bada ho sakta hai.

> **Note:** Denominators `b` aur `d` wale padosi fractions ke beech `1 / (b · d)` ka gap hota hai.

## Hal tak pahuncho

### Example 1: chaar rounds ke denominators

`n = 4` ke liye denominators kram se 1, 4, 3, 2, 3, 4, 1 hain. Har padosi pair coprime hai aur uska sum 4 se bada hai. 4 tak ke saare ordered coprime pairs ke products ka sum 55 hai. Jinka sum 4 se zyada nahi, wo pairs (1, 1), (1, 2), (2, 1), (1, 3) aur (3, 1) hain, aur unke products ka sum 11 hai. To jawab 55 - 11 = 44 hai.

**Kyun ye example?** Isse ghatane wala step un numbers par dikhta hai jinhe tum khud likh sakte ho.

### Brute force

Saare nishaanon par chalo. Lagbhag `0.3 · n²` tukde hain, `n = 10^9` ke liye namumkin.

### Optimal

Do denominators padosi tabhi hote hain jab wo coprime hon aur `b + d > n` ho. Common divisor `g` ko sign `μ(g)` ke saath lo, aur `m = n / g` rakho. Tab pairs `g²` guna `(1 + ... + m)²` minus `C(m + 2, 4)` dete hain. Barabar `m` wale blocks par chalo. `μ(g) · g²` ke prefix sums chahiye. Unhe `n^(2/3)` tak sieve karo. Badi values ke liye ye use karo: squares ke saath convolution karne par ye function 1 par 1 hai aur baaki jagah 0.

## Code likho

Input padho, `sumOfFineness` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scratches-on-the-glass-rod-run]]

Time complexity O(n^(2/3)) hai aur extra space O(n^(2/3)) hai.

Aam galti: `C(m + 2, 4)` ke chaaron factors ko reduce karne se pehle guna karna. Wo 64 bits se bahar jaata hai.

**Padosi fractions par sum, `b + d > n` wale coprime pairs par sum hai.**
