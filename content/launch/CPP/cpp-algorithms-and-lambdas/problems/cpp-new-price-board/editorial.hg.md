## Samasya

**Purane daam aur badlaav se nayi price list kaise banayein, aur phir har daam par tax jodein?**

```text
Input        Output
3 10         120 40 200
100 50 200   132 44 220
20 -10 0
```

Badlaav jodne par 120, 40 aur 200 milte hain. Das percent aur jodne par 132, 44 aur 220, round karne ko kuch nahi.

## Samasya samjho

- Pehli list `old` ke item `i` ko `change` ke item `i` ke saath jodti hai.
- Koi daam `1` se neeche nahi ja sakta.
- Tax naye daam par lagta hai, purane par nahi, aur upar round hota hai.

> **Note:** purani lists `const` hain aur waisi hi rehti hain.

## Hal tak pahuncho

### Example 1: ek item jo bahut gir gaya

Purana daam 15, badlaav -40, tax 8. Jod -25 hai, to naya daam 1 hai. Tax ke saath 1.08, jo upar round hokar 2 banta hai. Poore numbers mein (1 * 108 + 99) / 100 = 2.

**Kyun ye example?** isme ek rupaye ki had aur upar wali rounding dono lagte hain.

### Brute force

Positions par seedha loop aur `push_back` ek hi pass mein kaam kar deta hai. `transform` wahi baat ek line mein kehta hai aur galat hone ko koi index nahi bachta.

### Optimal

Pehle result sahi size ka banao, kyunki `transform` maujood jagahon mein likhta hai. Naye daam ke liye do inputs wala roop lo: `old` ki range, `change` ki shuruaat, result ki shuruaat aur do numbers wala lambda jo `std::max(1, a + b)` de. Tax ke liye ek input wala roop lo aur `p` ko lambda mein capture karo. Bina fraction ke upar rounding: `(v * (100 + p) + 99) / 100`. Sabse bada value 2000000 guna 200 hai, jo int mein aa jaata hai.

## Code likho

Input padho, `newPrices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: khali vector mein `result.begin()` se likhna, jahan koi jagah nahi.

**transform har element, ya har jodi, se ek naya element banata hai.**
