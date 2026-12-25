## Samasya

**Prime p se chhota wo sabse chhota x batao jahan har meter ke liye x^k[i], v[i] ke barabar ho, ya -1.**

```text
Input   Output
13 2    2
4 3
6 12
```

`x^4 = 3` aur `x^6 = 12` se `x^2 = 12 / 3 = 4` milta hai. 13 ke modulo me iske roots 2 aur 11 hain, to jawab 2 hai.

## Samasya samjho

- Dial 1 se p - 1 ka number hai, to wo kabhi 0 nahi.
- Aisa har x `x^(p-1) = 1` maanta hai.
- Readings ek doosre ko kaat sakti hain, tab jawab -1 hai.

> **Note:** `p` prime hai, to ek primitive root hota hai: uski powers har dial setting ek baar deti hain.

## Hal tak pahuncho

### Example 1: 11 ke modulo me do meters

`p = 11`, `x^3 = 9` aur `x^5 = 1` lo. `x^10 = 1` se shuru karke Euclid `x^3 = 9` ko milakar `x^1 = c` banata hai: step `x^10 / (x^3)^3` deta hai `x = 1 / 9^3 = 4`. Phir `x^5 = 4^5 = 1` bhi milta hai, to jawab 4 hai.

**Kyun ye example?** Isse dikhta hai ki do exponents hi dial ko poori tarah tay kar sakte hain.

### Brute force

Har setting check karo. p 10^9 ke paas ho to ye bahut slow hai.

### Optimal

Agar `x^a = s` aur `x^b = t`, to `x^(a - q·b) = s / t^q`. Exponents ke pair par Euclid chalane se `x^g = c` aur ek leftover `x^0 = r` bachta hai, jise `r = 1` hona chahiye. `g = p - 1` se shuru karke har meter par ye karo. Ab `g`, `p - 1` ko divide karta hai aur theek `g` roots hain. Agar `g ≥ √(p - 1)`, to roots aam hain, aur 1, 2, 3, ... check karna jaldi khatam hota hai. Warna primitive root `h` lo, baby-step giant-step se `(h^g)^e = c` wala `e` nikaalo, aur `i < g` ke liye `h^e · (h^((p-1)/g))^i` list karo. Dono raaste lagbhag √p ke hain.

## Code likho

Input padho, `smallestDial` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:studio-meters-agree-on-one-dia-run]]

Time complexity O(n log² p + √p log p) hai aur extra space O(√p) hai.

Aam galti: do searches me se sirf ek chunna. Har ek aadhe inputs par theek hai aur baaki aadhon par bahut slow.

**Jab do searches ulte cases me slow hon, to case ke size se chuno.**
