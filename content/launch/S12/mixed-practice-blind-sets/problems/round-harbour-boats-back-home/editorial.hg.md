## Samasya

**`D` shaamon me kitni boats apni pehli berth par wapas hoti hain, sab jodo.**

```text
Input    Output
12 5 3   20
```

`n = 12`, `a = 5` me shaam 1 par 4 boats ghar par hain, shaam 2 par saari 12, aur shaam 3 par phir 4. Jod 20 hai.

## Samasya samjho

- Har shaam pehle din se compare hoti hai, pichhli shaam se nahi.
- Berth 0 kabhi nahi hilti.
- `D` itna bada hai ki shaam-dar-shaam nahi chal sakte.

> **Note:** Ek hi boat kai lamps le sakti hai, har us shaam jab wo ghar par ho.

## Hal tak pahuncho

### Example 1: prime number of berths

`n = 7`, `a = 2`, `D = 6` lo. Powers 2, 4, 1 repeat hote hain. Shaam 3 aur 6 par saari 7 boats ghar par hain. Baaki 4 shaamon me sirf berth 0. Jod `14 + 4 = 18`.

**Kyun ye example?** Isse dikhta hai ki jawab is par depend karta hai ki `n` ke hisse ke liye `a^d` kab 1 banta hai.

### Brute force

Saari boats ko shaam-dar-shaam chalao. Ye `D · n` kaam hai, in limits par na-mumkin.

### Optimal

`d` shaamon ke baad boat `i` ghar par hai jab `(a^d − 1) · i`, `n` ka multiple ho. Aisi berths `g = gcd(a^d − 1, n)` hain. Aur `g`, apne saare divisors `e` par `φ(e)` ka sum hai. `n` ka divisor `e`, `a^d − 1` ko tabhi divide karta hai jab `d`, `a` ke modulo `e` order ka multiple ho. To dono sum badlo: jawab `n` ke divisors par `φ(e) · floor(D / ord_e)` ka sum hai. Ye zyada se zyada 6720 hain. Prime powers ke orders nikaalo aur lcm se jodo.

## Code likho

Input padho, `luckyTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-harbour-boats-back-home-run]]

Time complexity O(√n + τ(n) · log n), τ(n) is the number of divisors hai aur extra space O(τ(n)) hai.

Aam galti: `p²` ke liye bhi modulo `p` wala order lagana. Wo `p` guna bada ho sakta hai.

**Dino par sum ko divisors par sum se badlo.**
