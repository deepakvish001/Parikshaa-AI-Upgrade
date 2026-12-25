## Samasya

**Bill ka rule dobara likhe bina us par wrapping charge kaise jodoge?**

```text
Input       Output
2           3x20 = 60
1 20 3      2x50 gift = 115
2 50 2 15   175
```

Plain line 20 wale 3 pieces hain, yaani 60. Gift line 50 wale 2 pieces hain, yaani 100, aur wrap 15 jodta hai. Dono milkar 175.

## Samasya samjho

- `Bill` mein `price` aur `qty` private hain, isliye sirf `Bill` unhe use kar sakta hai.
- Wrap har bill par ek baar judta hai, har piece par nahi.

> **Note:** free piece ka rule parent ke `total()` ke andar hai, isliye child ko parent se poochhna padega.

## Hal tak pahuncho

### Example 1: gift mein barah mombattiyan

Price 10, quantity 12 aur wrap 4 lo. Constructor 10 aur 12 `Bill` ko bhejta hai aur 4 apne paas rakhta hai. `total()` pehle parent se poochhta hai: 12 pieces par 1 free, to 11 guna 10 yaani 110. Child 4 jodkar 114 lautata hai. Summary parent se `12x10` aati hai aur phir ` gift` lagta hai.

**Kyun ye example?** isme parent ka rule child ke jawab ke andar bacha rehta hai.

### Brute force

Child ko apni price aur quantity do aur formula copy karo. Aaj jawab sahi aayega, par shop free piece ka rule badle to do jagah theek karna padega, aur copy wali jagah aasani se chhoot jaati hai.

### Optimal

Child pehle apna parent wala hissa banata hai, constructor ki pehli line `super(price, qty)` se. Har override method mein `super.total()` ya `super.summary()` parent wala version chalata hai, aur child sirf apna farak jodta hai. Driver bill ko `Bill` type mein rakhta hai, phir bhi gift bill ke liye Java child ka method chalata hai.

## Code likho

Ek `GiftBill` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `super(...)` mein kaam ki values na dena, ya child mein total dobara nikaal kar free pieces kho dena.

**Parent ko apna kaam karne do aur sirf apna hissa jodo.**
