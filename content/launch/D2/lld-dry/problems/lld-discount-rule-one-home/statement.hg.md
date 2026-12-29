**`BulkRule` likho aur `Shop` ko badlo, taaki cart, bill aur refund teeno ek hi discount rule use karen** jise badla ja sake.

Aaj "500 rupaye se 10 % off" `Shop` ke andar teen baar likha hai.

`DiscountRule` interface diya hua hai. `amountOff(goods)` batata hai ki `goods` rupaye ke saamaan par kitne rupaye kam hote hain. Jawab `0` se `goods` tak hota hai. Kisi rule mein saamaan ka **price** matlab uski cost minus usi cost ka `amountOff`.

- `BulkRule(least, percent)`: `goods` kam se kam `least` ho to `goods` ka `percent` % kam karta hai, neeche round karke, warna `0`.
- `Shop(rule)` is rule, khaali cart aur bina bill ke shuru hota hai.
  - `changeRule(rule)`: cart ab se naya rule use karta hai. **Bill wahi rule rakhta hai jisse wo bana tha.**
  - `add(item, cost, pieces)`: cart mein ek line daalta hai. Wahi item phir aa sakta hai, alag cost par bhi.
  - `cartTotal()`: cart ke saare saamaan ka price, shop ke rule se. Khaali cart `0` deta hai.
  - `checkout()`: cart se bill banata hai, cart khaali karta hai aur bill ka number deta hai: 1, 2, 3 aur aage. Khaali cart se bill nahi banta aur `0` milta hai.
  - `paid(number)`: customer ne is bill ke jitne rupaye diye hain aur wapas nahi paaye. Shuru mein ye uske saamaan ka price hai. Anjaan number `0` deta hai.
  - `refund(number, item)`: bill se `item` ki har line hatata hai aur wapas diye rupaye return karta hai: `paid` minus bache saamaan ka price, **par `0` se neeche kabhi nahi**. `paid` utna hi kam hota hai. Anjaan bill, ya jo item us par ab nahi hai, `0` deta hai aur kuch nahi badalta.

Tumhari classes ke aas paas ke program ke paas apna ek rule hai, `FlatRule`, aur wo use tumhare rule ki tarah hi use karta hai.

Python mein methods ke naam `amount_off`, `change_rule` aur `cart_total` hain.
