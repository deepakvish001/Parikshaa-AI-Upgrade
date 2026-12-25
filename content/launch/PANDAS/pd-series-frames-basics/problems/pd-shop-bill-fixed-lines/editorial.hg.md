## Samasya

**Bill table ko bilkul tay roop ki lines mein kaise badlein?**

```text
Input          Output
1              item,qty,price,amount
2              atta,2,45.50,91.00
atta 2 45.50   soap,3,20.00,60.00
soap 3 20.00   TOTAL,5,,151.00
```

2 guna 45.50 = 91.00 aur 3 guna 20.00 = 60.00, isliye total line mein 5 pieces aur 151.00 hai.

## Samasya samjho

- Quantity poore number hai, paise mein hamesha do decimals.
- Total line mein price ki jagah khaali field hai.

> **Note:** quantity 0 wali row bhi print hoti hai.

## Hal tak pahuncho

### Example 1: chhota bill

`pen 3 7.50` aur `gum 1 1.00` lo. Amounts 22.50 aur 1.00 hain. Lines `pen,3,7.50,22.50` aur `gum,1,1.00,1.00` hain, aur aakhri `TOTAL,4,,23.50`.

**Kyun ye example?** dono price aise zero par khatam hote hain jo saada print gira deta.

### Brute force

Har price ko poore paise mein badlo, integers se guna karo, aur rupaye aur paise apni padding se likho. Jawab exact hai, par saari formatting khud likhni padti hai.

### Optimal

`qty` aur `price` columns ko guna karne se amount column ek saath banta hai, aur `sum` totals deta hai. `zip` se columns saath chalane par har column apna type rakhta hai, isliye quantity `3` chhapti hai, `3.0` nahi. f-string ka `.2f` har baar do decimals likhta hai.

## Code likho

Input padho, `bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `round(x, 2)` use karna, jo 7.50 ko `7.5` print karta hai.

**Calculation columns se karo, phir har value ko jaan boojh kar format karo.**
