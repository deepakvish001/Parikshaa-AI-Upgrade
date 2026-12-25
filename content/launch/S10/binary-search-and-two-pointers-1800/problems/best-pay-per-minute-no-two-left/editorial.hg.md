## Samasya

**Jab do padosi boriyan kabhi dono nahi chhodni, to sabse achha rupaye per minute poore paise me batao.**

```text
Input    Output
3        380
10 1 9
2 5 3
```

Bori 1 aur 3, 5 minute me 19 rupaye dete hain, yaani 380 paise per minute. Bori 2 jodne par 10 minute me 20 rupaye, sirf 200.

## Samasya samjho

- Rate kul rupaye bataa kul minute hai, boriyon ke rates ka average nahi.
- Niyam do saath wali boriyan chhodne se rokta hai.
- Agar rate `r` mumkin hai, to har chhota `r` bhi mumkin hai.

> **Note:** Boriyan unke apne rate se ek ek chunna fail hota hai, kyunki niyam ek buri bori force kar sakta hai.

## Hal tak pahuncho

### Example 1: ek forced bori

Boriyan (rupaye, minute): (8, 1), (1, 9), (1, 1), (8, 1). `r` = 300 par scores 500, -2600, -200, 500 hain. Bori 2 chhodne par bori 3 uthani padti hai: total 500 - 200 + 500 = 800, to 300 mumkin hai.

**Kyun ye example?** Isse dikhta hai ki DP bada nuksaan bachane ke liye chhota nuksaan sehta hai.

### Brute force

Boriyon ka har allowed set aazmao. 100000 boriyon ke sets kisi computer ke bas ke nahi.

### Optimal

`100·W / T ≥ r` ka matlab hai chuni boriyon par `(100w − r·t) ka jod ≥ 0`. To `r` par 0 se dus lakh tak binary search karo. Ek `r` ke liye line par do values ke saath chalo: best total jab abhi wali bori uthayi ho, aur jab chhodi ho. Chhodi bori sirf uthayi ke baad aa sakti hai. Saare numbers poore hain, to rounding error nahi.

## Code likho

Input padho, `bestRate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-pay-per-minute-no-two-lef-run]]

Time complexity O(n log R), R = 100 · 10^4 hai aur extra space O(1) hai.

Aam galti: scores 32 bit me jodna, ya check me greedy se bori lena.

**Ratio guess karte hi ratio wala sawaal jod wala sawaal ban jaata hai.**
