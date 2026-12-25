## Samasya

**Ek object text, number aur seedhe `+` mein alag alag value kaise de?**

```text
Input       Output
2 4         AB Rs 12.50
AB 1250     ABCD
CD 900      350
show 1      no
plate 1 2
diff 1 2
less 1 2
```

Text mein ticket 1 `AB Rs 12.50` hai. Do tickets ka `+` codes jodta hai, aur `-` fare ghatata hai.

## Samasya samjho

- Program tumhara conversion naam se kabhi call nahi karta, sirf `raw` ke liye `toString()`.
- Fare badal sakta hai, isliye jawab sawaal ke waqt banao.

> **Note:** `join` har item ko text banata hai, to wo bhi `"string"` hint se poochta hai.

## Hal tak pahuncho

### Example 1: ek ticket teen jagah

305 paise ka ticket `XY` lo. Template mein wo `XY Rs 3.05` banta hai. `t * 2` mein JavaScript ko number chahiye aur 305 milta hai. `"to " + t` mein saaf ichha nahi, to `XY` milta hai.

**Kyun ye example?** wahi object teen alag jawab deta hai.

### Brute force

Class mein `label()` aur `fare()` jaise methods do aur haath se call karo. Yahan ye nahi chalega, kyunki operators program mein pehle se likhe hain aur wo object se apne tareeke se poochte hain.

### Optimal

`[Symbol.toPrimitive](hint)` likho. `"number"` par fare, `"string"` par text aur baaki mein code lautao. JavaScript har conversion mein isse `valueOf` aur `toString` se pehle use karta hai. Seedha `t.toString()` ek saadha method call hai, isliye `toString` bhi likho aur string hint usi ko use kare. Paise ko do digits tak pad karo.

## Code likho

Ek `Ticket` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `"default"` ko `"number"` jaisa maanna, jisse `t + u` fare jod deta hai.

**`+` default hint se poochta hai, isliye use soch kar tay karo.**
