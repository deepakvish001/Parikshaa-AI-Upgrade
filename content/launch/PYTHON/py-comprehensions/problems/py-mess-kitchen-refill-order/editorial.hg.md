## Samasya

**Kaunse items target se neeche hain, aur kitne se?**

```text
Input    Output
3 10 4   2
rice 4   rice 6
dal 10   oil 10
oil 0    1
         oil 4
```

Target 10 par rice ke 4 hain, to 6 kharidne hain; oil ke 0 hain, to 10; dal ke pehle se 10 hain, wo aata hi nahi. Target 4 par sirf oil neeche hai.

## Samasya samjho

- Jis item ke bilkul `target` kilo hain wo kam nahi hai.
- Jawab ki value wo hai jo kam pad raha hai, jo bacha hai wo nahi.
- Poora item jawab mein bilkul nahi aana chahiye.

> **Note:** function do baar call hota hai, isliye `stock` waisa hi rehna chahiye.

## Hal tak pahuncho

### Example 1: ek kam item aur ek poora item

Store mein ghee 2 aur jam 9 hain, target 6. ghee ke liye `2 < 6` true hai, to naya pair `ghee: 6 - 2` yaani 4 banta hai. jam ke liye `9 < 6` false hai, to koi pair nahi banta. Jawab `{'ghee': 4}` hai.

**Kyun ye example?** ek hi register par condition ke dono nateeje dikh jaate hain.

### Brute force

`order = {}` se shuru karo, `stock.items()` par loop chalao aur `if` ke andar `order[item] = target - left` likho. Ek pass lagta hai aur chalta hai, bas ek idea kai lines mein phail jaata hai.

### Optimal

Dictionary comprehension mein `for` se pehle key aur value hote hain, `:` se jude. Yahan key item hai aur value `target - left`. Loop `stock.items()` se pairs leta hai, aur ant wala `if` un items ko hata deta hai jo kam nahi hain. Nayi dictionary banti hai, to purani chhui nahi jaati, aur insertion order bana rehta hai.

## Code likho

Input padho, `refill_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: value ki jagah `target - left if left < target else 0` likhna, jisse poore items zero ke saath reh jaate hain.

**Pair hatana ho to `if` ko `for` ke baad lagao, value ke andar nahi.**
