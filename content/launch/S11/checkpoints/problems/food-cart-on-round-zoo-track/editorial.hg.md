## Samasya

**Wo minute batao jab tak har bhookhe enclosure ko khaana mil chuka ho, ya -1.**

```text
Input    Output
10 4 3   3
8 2 0
```

10 jagahon par 4 ki kood se cart 0, 4, 8, 2 jaati hai. Bhookhi jagahein 8, 2 aur 0 minute 3 tak ho jaati hain.

## Samasya samjho

- Enclosures gole par `0` se `n - 1` hain.
- Minute `t` par cart `(k × t) mod n` par hai.
- Pehli visits me sabse der wali chahiye.

> **Note:** Cart `n / gcd(k, n)` minutes baad repeat karti hai aur sirf `gcd(k, n)` ke multiples par jaati hai.

## Hal tak pahuncho

### Example 1: 9 jagahon par 6 ki kood

n = 9 aur k = 6 par cart 0, 6, 3 jaati hai aur repeat karti hai. Bhookha enclosure 3 minute 2 par khaata hai. Bhookha enclosure 1 kabhi nahi, to jawab -1 hota.

**Kyun ye example?** Isse dikhta hai ki common factor 3 tay karta hai ki cart ki pahunch me kaunsi jagahein hain.

### Brute force

Cart ko n minutes chalao aur har jagah ki pehli visit likho. n ek billion tak hai, to bahut slow.

### Optimal

Humein sabse chhota `t` chahiye jisme `k·t ≡ x (mod n)`. `g = gcd(k, n)` lo. `g`, `x` ko divide na kare to koi `t` nahi. Warna `k`, `n` aur `x` ko `g` se divide karo. Ab `k/g` ka inverse modulo `n/g` hai, jo extended Euclid se ek baar milta hai. To `t = (x/g) × inverse mod (n/g)`. Sabse bada `t` lo. Product 10^18 tak ja sakta hai, isliye 64-bit ya BigInt use karo.

## Code likho

Input padho, `lastFed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:food-cart-on-round-zoo-track-run]]

Time complexity O(m + log n) hai aur extra space O(1) besides the input hai.

Aam galti: Product me overflow, ya common factor se divide karna bhoolna.

**Pehle gcd se divide karo, phir inverse lo.**
