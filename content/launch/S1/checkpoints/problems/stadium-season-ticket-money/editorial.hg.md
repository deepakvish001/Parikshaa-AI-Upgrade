## Samasya

**Poore season ka ticket paisa minus ground ka kharch nikaalo.**

```text
Input           Output
5 200 50 6000   20000
```

Ek match me 50 rupaye ke 200 ticket bikte hain, yaani 10000. Ground ka kharch 6000 hai, to 4000 bachta hai. Paanch match se 20000.

## Samasya samjho

- `m` matches ki ginti hai.
- Har match me `s` seats `p` rupaye par bikti hain.
- `c` har match ke liye dena padta hai, ek baar nahi.

> **Note:** Jawab zero se neeche bhi ja sakta hai, aur do sau crore se bahut upar bhi.

## Hal tak pahuncho

### Example 1: ek chhota tournament

4 match, 30 seats, 100 rupaye aur 3500 kharch lo. Ek match se 3000 aate hain aur 3500 lagte hain, to 500 ka nuksaan. Chaar match me 2000 ka nuksaan, aur program `-2000` print karta hai.

**Kyun ye example?** Isme nuksaan dikhta hai, to minus sign bhi jawab ka hissa hai.

### Brute force

Loop me har match ke liye ticket paisa jodo aur kharch ghatao. Sahi hai aur zyada se zyada 1000 baar chalta hai, par ek multiplication wahi kaam karta hai.

### Optimal

Pehle ek match nikaalo: `s * p - c`. Phir `m` se multiply karo. Sabse badi value 1000 guna 100000 guna 10000 ke paas hai, yaani 10^12. 32-bit integer ise nahi rakh sakta, isliye C++ aur C me `long long` aur Java me `long` lo, har us number ke liye jo hisaab me aata hai.

## Code likho

Input padho, `seasonMoney` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stadium-season-ticket-money-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: `int` use karna, jisse product ghoom kar ajeeb number print hota hai. Doosri galti kharch sirf ek baar ghatana hai.

**Type chunne se pehle sabse bade jawab ka andaza lagao.**
