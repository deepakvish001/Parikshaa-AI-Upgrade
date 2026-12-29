**`FlatOff`, `PercentOff` aur `Bill` classes likho**, taaki bill kisi bhi tarah ka discount le sake, wo bhi jo tumne kabhi dekha nahi.

`Discount` interface diya hua hai. Usme ek method hai, `amountOff(total)`: `total` rupaye ke bill par ye discount kitne rupaye kam karta hai.

- `FlatOff(amount, least)`: `total` kam se kam `least` ho to `amount` kam karta hai, warna `0`.
- `PercentOff(percent, cap)`: `total` ka `percent` % kam karta hai, neeche round karke, par `cap` se zyada kabhi nahi.
- `Bill()` khaali shuru hota hai aur uske chaar methods hain:
  - `addItem(price, quantity)` bill mein saamaan jodta hai.
  - `addDiscount(discount)` discount lagata hai. Ek bill par kai ho sakte hain, ek hi tarah ke do bhi.
  - `total()` saare saamaan ka daam deta hai, bina discount ke.
  - `payable()` batata hai kitna dena baaki hai. **Har discount `total()` par nikalta hai**, doosre discount ke baad bache hue par nahi. Jawab `0` se neeche kabhi nahi jaata.

Saamaan aur discount kisi bhi kram mein aa sakte hain: discount us saamaan ko ginta hai jo `payable()` call hote waqt bill par hai.

Tumhari classes ke aas paas ke program ke paas apna ek teesra discount hai, `RoundDown`. Wo use baaki sab ki tarah hi tumhare `Bill` ko deta hai. Isliye `Bill` ye na pooche ki discount kis class ka hai.

Python mein methods ke naam `amount_off`, `add_item` aur `add_discount` hain.
