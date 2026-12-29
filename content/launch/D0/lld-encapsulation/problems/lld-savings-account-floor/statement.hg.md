**`SavingsAccount` class likho**, jiska balance floor se neeche kabhi na jaaye, chahe usse kuch bhi maanga jaaye.

`SavingsAccount(opening, floor)` `opening` rupaye ke saath account kholta hai. Floor wo kam se kam balance hai jo account mein rehna hi chahiye. `opening` kabhi `floor` se kam nahi hota, aur `floor` kabhi `0` se kam nahi hota.

- `deposit(amount)` paise jama karta hai. `1` se kam `amount` mana hai.
- `withdraw(amount)` paise nikaalta hai. Ye tab mana hai jab `amount` `1` se kam ho, ya balance floor se neeche chala jaaye. Balance theek floor par aa jaaye to chalega.
- `setFloor(newFloor)` floor badalta hai. Ye tab mana hai jab `newFloor` `0` se kam ho ya us waqt ke balance se zyada ho.
- `balance()` account ke rupaye deta hai.
- `available()` batata hai ki abhi zyada se zyada kitne rupaye nikal sakte hain.

Pehle teen method kaam hone par `true` dete hain aur mana hone par `false`. **Mana hui call kuch nahi badalti.**

Tumhari class ke aas paas ka program ek saath kai accounts rakhta hai. Har ek ka apna balance aur apna floor hai.

Python mein `setFloor` ka naam `set_floor` hai.
