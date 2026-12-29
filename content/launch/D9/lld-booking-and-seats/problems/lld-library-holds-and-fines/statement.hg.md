**`DailyFine` aur `Library` classes likho**, ek library ke liye jo copies deti hai, har title ke liye intezaar karte members ki line rakhti hai, aur fine leti hai.

`FinePolicy` interface diya hua hai: `fine(daysLate)` rupaye mein fine return karta hai. Program ke paas apni ek policy hai. **Policy se tabhi poochho jab book late ho**, 1 din ya zyada; jo book late nahi, uska fine `0` hai.

- `DailyFine(perDay, cap)`: har din ka `perDay`, `cap` se zyada kabhi nahi.
- `Library(policy, loanDays, limit)`. Kai ek saath khuli ho sakti hain, har ek ki apni books aur apne udhaar.
  - `addCopies(title, count)`: `count` aur copies laata hai.
  - `borrow(member, title, day)` pehla word return karta hai jo sahi baithe:
    - `unknown`: is title ki koi copy kabhi jodi nahi gayi
    - `has`: member ke paas iski ek copy abhi hai
    - `owes`: member par paisa baaki hai
    - `limit`: member ke paas pehle se `limit` books hain
    - `none`: is member ke liye koi copy rakhi nahi hai aur shelf par bhi nahi hai
    - `ok`: member ko rakhi hui copy milti hai, warna shelf se ek. Use `day + loanDays` tak lautana hai.
  - `hold(member, title)`: member ko title ki line ke ant mein lagata hai aur jagah return karta hai, `1` se. `0` jab title anjaan ho, member ke paas title ho, wo pehle se line mein ho ya uske liye copy rakhi ho, ya shelf par copy ho.
  - `giveBack(member, title, day)`: fine return karta hai aur use member ke udhaar mein jodta hai; `-1` jab member ke paas wo title na ho.
  - `dropHold(member, title)`: line ki jagah ya rakhi hui copy chhodta hai. False jab dono na hon.
  - `pay(member, amount)`: jo ab bhi baaki hai wo return karta hai, `0` se neeche kabhi nahi. Udhaar se zyada paisa rakha nahi jaata.
  - `waiting(title)`, `kept(title)`: line wale members, aur wo jinke liye copy rakhi hai, jo pehle aaya wo pehle. Anjaan title ke liye khaali. Caller in lists ko badal sakta hai.

**Jo bhi copy khaali hoti hai**, nayi, lautayi hui ya chhodi hui, wo line ke pehle member ke liye rakhi jaati hai, jo phir line se nikal jaata hai. Line mein koi na ho to wo shelf par jaati hai.

Python mein: `days_late`, `add_copies`, `give_back`, `drop_hold`.
