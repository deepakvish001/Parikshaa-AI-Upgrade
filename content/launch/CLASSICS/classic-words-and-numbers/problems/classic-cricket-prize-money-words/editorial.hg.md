## Samasya

**Har prize amount ko English words me likho.**

```text
Input    Output
2        Forty Two
42       One Hundred Twenty Three Thousand Four Hundred Fifty Six
123456
```

42 `Forty Two` hai. 123456 123 aur 456 me tootta hai: 123 bolo, `Thousand` jodo, phir 456 bolo.

## Samasya samjho

- Teen digits ka har group ek hi tarah padha jaata hai.
- `000` wala group koi word nahi jodta, apna naam bhi nahi.
- `Zero` tabhi aata hai jab poora amount 0 ho.

> **Note:** Amounts lagbhag 10^12 tak jaate hain, to C, C++ aur Java me 64-bit type lo.

## Hal tak pahuncho

### Example 1: beech ke khaali groups

2000000040 lo. Billions group 2 hai, to `Two Billion`. Millions aur thousands groups 0 hain, to kuch nahi judta. Units group 40 hai, to `Forty`.

**Kyun ye example?** Beech ke do groups khaali hain, aur unke naam nahi aane chahiye.

### Brute force

Recursion jo sabse bada fit hone wala scale leti hai, quotient bolti hai aur phir remainder. Chhoti aur sahi hai, remainder 0 hote hi ruk jaati hai.

### Optimal

1 se 19 aur tens ke words ki table rakho. Scales 10^9, 10^6, 10^3 aur 1 par jao. Group `x / value % 1000` hai. 0 na ho to hundreds digit `Hundred` ke saath bolo, phir baaki: 20 ya zyada ho to pehle tens word, phir unit ya teen word. Scale ka naam jodo. 0 ko sabse pehle sambhalo.

## Code likho

Input padho, `numberInWords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-cricket-prize-money-wo-run]]

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: group zero hone par bhi `Thousand` ya `Million` jod dena.

**Teen digit ka group ek baar solve karo aur har scale par wahi lagao.**
