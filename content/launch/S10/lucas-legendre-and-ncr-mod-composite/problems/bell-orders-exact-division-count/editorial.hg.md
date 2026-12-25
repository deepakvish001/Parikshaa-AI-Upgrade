## Samasya

**`a!` se `b!` tak ke saare factorials ke product me prime `p` ka exponent nikaalo.**

```text
Input    Output
3        4
6 9 5    3
8 10 7   7
5 8 3
```

Pehle test me `6!`, `7!`, `8!` aur `9!` me ek-ek factor 5 hai, to total 4 hai.

## Samasya samjho

- Numbers guna karne par exponents jud jaate hain, to `d` = `a` se `b` tak `d!` ke exponents ka jod chahiye.
- `d!` me `p` ka exponent `d // p + d // p² + …` hai.
- Jawab `10^17` ke paas ja sakta hai, to 64-bit numbers lo.

> **Note:** Tests 20000 tak ho sakte hain aur har range me `10^9` din, to din-din nahi ghoom sakte.

## Hal tak pahuncho

### Example 1: 9 tak ke factorials aur prime 3

`n = 9` aur `q = 3` lo. `i` = 0 se 9 ke liye `i // 3` hai 0, 0, 0, 1, 1, 1, 2, 2, 2, 3. 3 poore blocks hain aur aakhri block me ek number. Jod `3·3 + 3·1 = 12` hai. `q = 9` par sirf `i = 9` se 1 milta hai. To `1! · … · 9!` me exponent 13 hai.

**Kyun ye example?** Isme prime ki do powers lagti hain, aur aakhri block baaki se chhota hai.

### Brute force

Har din par jao, aur har din ke liye `p` ki saari powers se quotients jodo. `b = 10^9` aur `p = 2` par ek hi test me karib `3·10^10` steps lagte hain.

### Optimal

Maano `S(n)` matlab `1!` se `n!` tak ke exponents ka jod. To jawab `S(b) − S(a−1)` hai. Kram badlo: `p` ki har power `q` ke liye 0 se `n` tak ke saare `i` par `i // q` jodo. `full = n // q` aur `rest = n % q` ho to poore blocks `q · (0 + 1 + … + (full−1))` dete hain, aur aakhri block `full · (rest + 1)`. Powers sirf karib 30 hain, to har test bahut tez hai.

## Code likho

Input padho, `splitCount` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bell-orders-exact-division-cou-run]]

Time complexity O(log b) per test hai aur extra space O(1) hai.

Aam galti: sirf `q = p` lena. Tab `p²` aur badi powers ke extra factors chhoot jaate hain.

**Factorial exponents ka jod lamba ho to jod ki jagah badlo aur power ke hisaab se gino.**
