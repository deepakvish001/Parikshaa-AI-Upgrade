## Samasya

**Un lockers ke numbers jodo jinhe theek ek painter paint karta hai.**

```text
Input      Output
1          99
1 20 3 4
```

Painter ek 3, 6, 9, 12, 15, 18 paint karta hai aur painter do 4, 8, 12, 16, 20. Sirf 12 common hai, to baaki ka sum 99 hai.

## Samasya samjho

- Locker par theek ek coat tab lagta hai jab `a` aur `b` me se ek uske number ko divide kare, dono nahi.
- Range ke dono ends gine jaate hain.
- Jawab numbers ka sum hai, lockers ki ginti nahi.

> **Note:** Do coat wale lockers sum se poori tarah hatne chahiye, sirf ek baar nahi.

## Hal tak pahuncho

### Example 1: 12 tak numbers 2 aur 3

a = 2 aur b = 3 ke saath 1 se 12 lo. 2 ke multiples ka sum 2 * (6 * 7 / 2) = 42 hai. 3 ke multiples ka 3 * (4 * 5 / 2) = 30. Common multiples 6 aur 12 ka sum 18 hai. Result 42 + 30 - 36 = 36 hai.

**Kyun ye example?** Isme do common multiples hain, to unhe sirf ek baar ghatane par jawab saaf alag aata hai.

### Brute force

Har locker check karo. 10^4 corridors aur 10^9 lockers ho to 10^13 checks.

### Optimal

`n` tak `m` ke multiples `m, 2m, ..., km` hain jahan `k = n // m`, to unka sum `m * k(k+1) / 2` hai. Do coat matlab `c = lcm(a, b) = a / gcd(a, b) * b` ka multiple. Ye numbers dono sums me hain, isliye `S(a) + S(b) - 2 S(c)` lo. Range ke liye `R` wali value minus `L - 1` wali value.

## Code likho

Input padho, `oneCoatSum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-lockers-painted-once-run]]

Time complexity O(t log(a + b)) hai aur extra space O(1) hai.

Aam galti: common multiple ke liye `a * b` lena. 4 aur 6 ke common multiples 12 se shuru hote hain, 24 se nahi.

**Do sets me se theek ek: dono jodo aur overlap do baar hatao.**
