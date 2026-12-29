**`CashMachine(bank, cash)` class likho**, jo customer ko card se paise tak le jaati hai.

`cash` wo hai jo machine mein shuru mein hai. `Bank` interface diya hua hai, aur machine ko bank bahar se milta hai:

- `accepts(card)`: kya ye card chal sakta hai?
- `check(card, pin)`: kya pin sahi hai?
- `block(card)`: ye card block karo.
- `take(card, amount)`: account se paise leta hai aur true return karta hai, ya kam hon to false.

`state()` return karta hai `empty` (andar cash nahi aur koi visit nahi), `ready` (cash hai aur koi visit nahi), `pin` ya `amount`. Baaki methods ek shabd return karte hain. **Jis state ka naam yahan nahi hai usme wo `refused` return karte hain, kuch nahi badalte aur bank ko call nahi karte.**

- `fill(amount)`, `empty` ya `ready` mein: cash jodta hai, `ok` return karta hai.
- `insert(card)`, `ready` mein: `accepts` poochta hai. False ho to `returned`. Warna visit `pin` state mein shuru hoti hai; `ok` return karta hai.
- `pin(code)`, `pin` mein: `check` poochta hai. Sahi: state `amount`, `ok` return karta hai. **Is visit ka** pehla aur doosra galat pin `wrong` return karta hai. Teesra `block` call karta hai, visit khatam karta hai aur `kept` return karta hai.
- `amount(rupees)`, `amount` mein, isi kram mein dekhta hai: 100 ka multiple nahi to `notes`; andar ke cash se zyada to `short`; phir `take` call karta hai, aur false par `balance`. In sab ke baad customer phir koshish kar sakta hai. Warna cash kam hota hai, visit khatam hoti hai, aur `paid` return hota hai.
- `cancel()`, `pin` ya `amount` mein: visit khatam karta hai, `card` return karta hai.

Visit khatam hone par machine `ready` hoti hai, ya cash na bacha ho to `empty`. Har visit bina galat pin ke shuru hoti hai. Bank ko sirf wahin call karo jahan yahan likha hai, har baar ek baar. Kai machines ek bank baant sakti hain.
