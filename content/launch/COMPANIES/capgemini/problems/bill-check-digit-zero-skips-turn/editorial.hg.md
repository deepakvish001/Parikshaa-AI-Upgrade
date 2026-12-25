## Samasya

**Dukaan ke weight wale niyam se har bill number ka check digit nikaalo.**

```text
Input   Output
1       1
40785
```

40785 me right se digits 5, 8, 7, 0 aur 4 hain. Ye 5, 7, 3, kuch nahi aur 4 dete hain, to sum 19 hai aur ek aur jodne par 20 banta hai.

## Samasya samjho

- Weights right wale sire se diye jaate hain, number ke shuru se nahi.
- Digit `0` kuch nahi jodta aur baari agle non-zero digit ke paas hi rehti hai.
- `18` jaise product ko `1 + 8` se badal dete hain.

> **Note:** Bill number 10^18 tak ho sakta hai, isliye 32-bit integer chhota padta hai. C++ aur C me `long long`, Java me `long`, aur JavaScript me `BigInt` lo.

## Hal tak pahuncho

### Example 1: do zero wala ek number

3006 lo. Right se 6 ko weight 1 milta hai aur 6 deta hai. Dono zero chhod diye jaate hain. Digit 3 ko agli baari ka weight 2 milta hai aur 6 deta hai. Sum 12 hai, to check digit 8 hai.

**Kyun ye example?** Dono zero digits ke beech me hain. Agar wo baari kharch karte, to digit 3 ko weight 1 milta aur jawab badal jaata.

### Brute force

Number ko text banao, zeros hatao, baaki ko ulta karo aur position ke hisaab se weights lagao. Yahan ye theek chalta hai aur apne loop ko jaanchne ka achha tareeka hai.

### Optimal

`x % 10` se ek-ek digit padho, phir 10 se poora division karke wo digit hata do. Ek counter `turn` rakho. Jab digit zero na ho, use `turn % 3 + 1` se guna karo, product ke digits ka sum jodo, aur `turn` badhao. Ant me `(10 - s % 10) % 10` print karo, taaki 0 par khatam hone wale sum ka jawab 0 aaye, 10 nahi.

## Code likho

Input padho, `checkDigit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bill-check-digit-zero-skips-tu-run]]

Time complexity O(t · digits) hai aur extra space O(1) hai.

Aam galti: Zero par bhi counter badhana, ya sum pehle se 0 par khatam ho tab bhi 10 print karna.

**Counter tabhi badhao jab gini jaane wali cheez sach me hui ho.**
