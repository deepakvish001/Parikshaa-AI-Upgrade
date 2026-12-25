## Samasya

**Pichhle do codes se mod `m` banne wali series me poochhi shelves ke codes batao.**

```text
Input       Output
3 1 1 1 1   1 0 0
3
1 4 100
```

`m = 3` aur dono pehle codes 1 hon, to codes 1, 1, 2, 0, 2, 2, 1, 0 chalte hain aur dobara shuru. To shelf 100 shelf 4 jaisi hai, code 0.

## Samasya samjho

- Shelves 1 se number hoti hain.
- Codes der se repeat hona shuru ho sakte hain: pehle kuch pairs unique ho sakte hain.
- `q = 0` allowed hai, tab code sirf ek code par depend karta hai.

> **Note:** Period us block ki lambai hai jo repeat hota hai. Usse pehle wala hissa tail kehlata hai.

## Hal tak pahuncho

### Example 1: ek code ki tail

`m = 8`, `p = 2`, `q = 0`, codes 1 aur 2 lo. Series 1, 2, 4, 0, 0, 0 hai. Pair (0, 0) period 1 se repeat hota hai, aur usse pehle ke teen codes wapas nahi aate.

**Kyun ye example?** `n mod period` lene wala solution yahan shelf 1 ke liye 0 bolega.

### Brute force

Har sawaal ke liye shelf `n` tak codes banao. `n` 10^15 tak jaata hai.

### Optimal

Agla code pichhle do codes ke pair se tay hai, to barabar pairs ka future barabar hai. Sirf `m²` pairs hain, zyada se zyada das lakh, to koi dohrayega. Codes banao jab tak pair pehle index `start` par na dikha ho; period banaye codes minus `start` hai. Bane hisse se aage ka index `i`, `start + (i - start) mod period` par jaata hai.

## Code likho

Input padho, `shelfCodes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-library-shelf-code-recur-run]]

Time complexity O(m² + t) hai aur extra space O(m²) hai.

Aam galti: ye maan lena ki cycle shelf 1 se shuru hota hai. Ye tab sach hai jab `q` ka mod `m` inverse ho, hamesha nahi.

**Finite state ko repeat hona hi hai; bas dekho kahan se aur kitni lambai.**
