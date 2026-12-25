## Samasya

**`m` size ke pahiye ke wo hooks gino jin tak kam se kam ek rangrez pahunchti hai.**

```text
Input   Output
12 2    4
8 6
```

`m = 12` me step 8 `gcd(8, 12) = 4` ke multiples tak pahunchta hai, aur step 6, 6 ke multiples tak. Union 0, 4, 6, 8 hai.

## Samasya samjho

- Rangrez chalti rehti hai, to wo `0, s, 2s, ...` modulo `m` par jaati hai.
- Ye theek `gcd(s, m)` ke multiples hain.
- Alag rangrezon ke sets overlap karte hain, aur har hook ek hi baar ginta hai.

> **Note:** `m` `10^12` tak hai, isliye hooks par loop chalana mumkin nahi.

## Hal tak pahuncho

### Example 1: 18 hooks wala pahiya

`m = 18` aur steps 4, 9 lo. gcd values 2 aur 9 hain. 18 ke wo divisors jinhe 2 ya 9 divide karta hai: 2, 6, 9 aur 18. Inke groups me phi(9)=6, phi(3)=2, phi(2)=1 aur phi(1)=1 hooks hain, to 10 hooks use hote hain.

**Kyun ye example?** Isme do gcd values hain jo 18 par milti hain, to sizes 9 aur 2 jodne se ek hook do baar ginta.

### Brute force

Har rangrez ko 0 par wapas aane tak chalao aur hooks mark karo. `n * m` steps tak lag sakte hain, jo kisi bhi limit se bahar hai.

### Optimal

Har hook ko `gcd(hook, m) = g` wale group me daalo. gcd `d` wali rangrez hook `x` tab use karti hai jab `d`, `x` ko divide kare, aur `d` `m` ka divisor hai, to matlab `d`, `g` ko divide karta hai. Isliye poora group use hota hai ya nahi. Uska size `phi(m/g)` hai. `m` ko trial division se factorise karo, divisors badhte kram me banao, har `gcd(s, m)` mark karo, aur divisor ko mark maano jab wo kisi marked divisor guna ek prime ho. Marked groups ke `phi(m/g)` jodo.

## Code likho

Input padho, `usedHooks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dye-wheel-hooks-that-get-cloth-run]]

Time complexity O(sqrt(m) + n log m + D · w) hai aur extra space O(D) hai.

Aam galti: saare steps ka ek saath gcd lena. Wo set moves milane se banta hai, kisi ek rangrez ka nahi.

**Cycle par multiples ke sets ka union, covered divisors par phi ka jod hai.**
