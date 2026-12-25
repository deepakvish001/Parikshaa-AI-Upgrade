## Samasya

**Jo entry `int` balance ko overflow kare use kaise mana karein?**

```text
Input          Output
2147483000 3   OK 2147483600
1 600          NO 2147483600
1 700          OK 2147483400
2 -100
```

Balance sabse bade `int` se thoda neeche shuru hota hai. 600 jodna fit hota hai. 700 jodna fit nahi hota, isliye answer NO hai aur kuch nahi badalta. 200 dena theek hai.

## Samasya samjho

- Multiplication aur addition dono overflow ho sakte hain.
- Mana ki gayi entry kuch nahi badalti.
- Do sire hain: sabse bada aur sabse chhota `int`.

> **Note:** ghoomi hui value aam number jaisi dikhti hai, isliye baad mein aankh se pakadna mushkil hai.

## Hal tak pahuncho

### Example 1: coupons ka bada dher

Balance -5 aur ek arab ke 3 coupons lo. Product teen arab hai, sabse bade `int` se zyada, isliye `multiplyExact` throw karta hai. Hum `false` return karte hain aur balance -5 hi rehta hai.

**Kyun ye example?** isse dikhta hai ki sum try karne se pehle product check hota hai.

### Brute force

Sum `long` mein karo aur `Integer.MAX_VALUE` aur `Integer.MIN_VALUE` se compare karo, pehle product ke liye aur phir balance ke liye. Ye chalta hai, par ek comparison bhoolna aasaan hai.

### Optimal

`Math.multiplyExact` aur `Math.addExact` `*` aur `+` jaisa hi kaam karte hain par result fit na ho to `ArithmeticException` throw karte hain. Dono ko ek `try` mein rakho aur `box[0]` tabhi likho jab dono safal hon.

## Code likho

Input padho, `add` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf ye dekhna ki result negative ho gaya, ya sirf upar wali limit check karna.

**Jahan overflow matter karta hai, exact methods use karo.**
