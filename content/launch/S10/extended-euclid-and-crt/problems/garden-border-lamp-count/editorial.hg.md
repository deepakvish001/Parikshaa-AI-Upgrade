## Samasya

**a·x + b·y = c ke wo non-negative solutions gino jinke total x + y ka m se remainder r ho.**

```text
Input        Output
1            2
3 5 75 3 0
```

Length 75 ki chhe borders hain. Unke patthar ke total har baar 2 badhte hain, aur sirf 15 aur 21, 3 se divide hote hain.

## Samasya samjho

- `x` `a` wale pattharon ki ginti hai aur `y` `b` walon ki.
- `m` lamp ka group hai aur `r` aakhri lamp ke baad bache patthar.
- Sirf dono ginti matter karti hai, lagane ka order nahi.

> **Note:** `c` 10^18 tak ho sakta hai, aur jawab bhi, to 64-bit types lagao.

## Hal tak pahuncho

### Example 1: 2 aur 7 cm ke patthar

c = 40, m = 3 aur r = 1 lo. 2x + 7y = 40 me y even hona chahiye: (20,0), (13,2), (6,4). Total 20, 15, 10 hain, to har step par total 5 ghatta hai. 3 se remainders 2, 0, 1 hain. Sirf teesri jodi chalti hai, to jawab 1.

**Kyun ye example?** Total ek fixed step se ghatte hain, aur poora idea yahi hai.

### Brute force

`a` wale pattharon ki har ginti try karke dono shartein check karo. Ye 10^18 tak tries hain.

### Optimal

`g = gcd(a, b)` lo; agar wo `c` ko divide nahi karta to jawab 0. Sab ko usse divide karo. Modular inverse se sabse chhota `x0` nikaalo, aur usse `y0`. Solutions `x0 + k·b`, `y0 - k·a` hain, `k` 0 se `K = y0 / a` tak. Total `x0 + y0 + k·(b - a)` hai. To `k·(b - a) ≡ r - x0 - y0 (mod m)` chahiye. `h = gcd(b - a, m)` lo: solution tabhi hai jab `h` right side ko divide kare, aur tab har `m / h` values of `k` me ek. Unhe `K` tak gino.

## Code likho

Input padho, `borderWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garden-border-lamp-count-run]]

Time complexity O(log) per case hai aur extra space O(1) hai.

Aam galti: ye bhool jaana ki `b - a` negative ho sakta hai ya `m` ke saath common factor rakh sakta hai.

**Solutions par doosri shart aksar parameter par bas ek aur congruence hoti hai.**
