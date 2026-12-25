## Samasya

**Tray ke har item ko zero, ek ya do items mein kaise badlein, jabki bundles bandhe rahein?**

```text
Input   Output
3       3
S A1    A1
S R7    R7
S X2    ACK-R7
        old 0
```

`A1` se ek item, `R7` se do aur `X2` se koi nahi, isliye nayi tray mein teen items hain aur koi bundle nahi tha.

## Samasya samjho

- Slip sirf khule `R` letter ke liye judti hai.
- Bundle pehle bhi ek item hai aur baad mein bhi.

> **Note:** code ka sirf pehla character faisla karta hai.

## Hal tak pahuncho

### Example 1: ek bundle aur ek letter

Bundle `X1`, `C5` aur letter `R2` lo. Bundle filter hokar `C5` wali array banta hai; callback aisi array return karta hai jiske andar wo array hai, to ek level khulta hai aur bundle bach jaata hai. Letter se `R2` aur uski slip milti hai. Result mein teen items hain.

**Kyun ye example?** isse dikhta hai ki bundle ko apni alag wrapping kyun chahiye.

### Brute force

Loop chalao aur result array mein push karo, har item ke liye chuno kya push karna hai. Chalta hai, par sealed tray loop nahi deti, aur har case ka apna push chahiye.

### Optimal

`flatMap` har item par tumhara function call karta hai aur return hui arrays ko order mein jodta hai. Isliye item hatane ko `[]`, rakhne ko `[code]`, aur slip jodne ko `[code, slip]` return karo. Bundle ke liye pehle `filter` se nayi array banao, phir `[good]` return karo: flatten sirf bahar wale brackets hatata hai. Kuch na bache to `[]`. `filter` purane bundle ko nahi badalta.

## Code likho

Input padho, `sortTray` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + K) hai aur extra space O(n + K) hai.

Aam galti: filtered bundle ko hi return kar dena. Tab `flatMap` uske letters tray mein bikher deta hai.

**`flatMap` ke result mein array ko ek item rakhna ho to use ek baar aur wrap karo.**
