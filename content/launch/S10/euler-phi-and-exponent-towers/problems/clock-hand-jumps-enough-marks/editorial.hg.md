## Samasya

**Har din ke liye wo jumps gino jo zaroorat jitne ya zyada marks jalaate hain.**

```text
Input   Output
12 3    12 8 6
1 4 5
```

12 marks ke divisors 1, 2, 3, 4, 6 aur 12 hain. Unhe 1, 1, 2, 2, 2 aur 4 jumps milte hain. Upar se jodo: need 4 me 4, 6 aur 12 aate hain, yaani 8 jumps, aur need 5 me 6 aur 12, yaani 6 jumps.

## Samasya samjho

- `n` marks ki ginti hai, aur har jump `k` 1 aur `n` ke beech hai.
- Ek mark ek hi baar gina jaata hai, chahe sui us par kitni bhi baar aaye.
- Har din ka jawab alag se dena hai.

> **Note:** n 10^12 tak ho sakta hai, isliye jumps ek ek karke try nahi kar sakte. Sirf n ki banawat dekhni hai.

## Hal tak pahuncho

### Example 1: 10 marks wali ghadi

10 marks par jump 5 se 2 marks aur jump 10 se 1 mark jalta hai. Jumps 2, 4, 6 aur 8 se 5 marks jalte hain. Jumps 1, 3, 7 aur 9 se saare 10. To 6 marks wale din ka jawab 4 hai, aur 5 marks wale ka 8.

**Kyun ye example?** Chaaron tarah ke jumps dikhte hain, to saaf hota hai ki jawab sirf 10 ke saath gcd tay karta hai.

### Brute force

Har jump try karo, jale marks n / gcd(n, k) se nikaalo, aur har din ke liye gino. Ye karib n times q steps hain, 10^12 par namumkin.

### Optimal

Jump `k` se sui `n / gcd(n, k)` marks jalati hai. `n` ke divisor `d` ke liye `d` marks jalane wale jumps `(n / d) · j` hain jahan `j` 1 se `d` tak ho aur `gcd(j, d) = 1`. To unki ginti `phi(d)` hai. `n` ko square root tak factor karo, har divisor uske phi ke saath banao, sort karo, bade se phi jodo, aur har need ko binary search karo.

## Code likho

Input padho, `countJumps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clock-hand-jumps-enough-marks-run]]

Time complexity O(√n + D log D + q log D), D is the number of divisors of n hai aur extra space O(D + q) hai.

Aam galti: har din ke liye saare divisors par loop chalana. Divisors 6720 tak aur din 50000 tak ho sakte hain.

**Jab sawaal sabhi k ke liye gcd(n, k) par ho, to k ko divisor ke hisaab se baanto aur har group phi se gino.**
