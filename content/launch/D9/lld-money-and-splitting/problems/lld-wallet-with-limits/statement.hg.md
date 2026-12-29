**`DayLimit`, `CountLimit` aur `Wallet` classes likho**: ek wallet jo paise jodta, deta aur bhejta hai, kitni bhi limits maanta hai aur apni aakhri entries dikhata hai.

`Limit` interface diya hua hai. `allows(day, amount)` batata hai ki `day` par `amount` kharch ho sakta hai ya nahi; ye kuch nahi badalta. `spent(day, amount)` limit ko batata hai ki ye paisa kharch ho gaya.

- `DayLimit(most)`: ek din mein zyada se zyada `most` rupaye.
- `CountLimit(most)`: ek din mein zyada se zyada `most` baar kharch.
- `Wallet(most)` `0` se shuru hota hai aur `most` se zyada kabhi nahi rakhta:
  - `addLimit(limit)` wallet par limit lagata hai. **Ek hi limit object kai wallets par ho sakta hai**; tab wo sabka kharch milakar ginta hai. Limit sirf wahi ginti hai jo use banne ke baad bataya gaya.
  - `add(day, amount)` `ok` return karta hai, ya `full` jab balance `most` se upar jaaye.
  - `pay(day, amount)` `ok` return karta hai, `low` jab balance kam ho, ya `limit` jab koi bhi limit ijaazat na de.
  - `send(day, amount, other)` doosre wallet mein paisa bhejta hai. Ye `ok`, `low`, `limit` return karta hai, ya `full` jab `other` mein jagah na ho.
  - `balance()` wallet ke rupaye deta hai.
  - `statement(count)` aakhri `count` entries nayi list mein deta hai, sabse purani pehle; kam hon to saari.

Kai wajah ek saath hon to `low`, `limit`, `full` mein se jo pehle aata hai wahi return hota hai. Mana ki hui call kuch nahi badalti: na balance, na entry, aur kisi limit ko khabar nahi hoti. Pay karna aur bhejna kharch hai; jodna aur paana nahi, aur sirf bhejne wale ki limits se poocha jaata hai. Kharch ke baad wallet ki har limit par `spent` ek baar call karo.

Entry `kind:amount:balance` hoti hai, uske baad ke balance ke saath. Kinds `add`, `pay`, `sent` aur `got` hain, jaise `pay:30:70`.

Program ke paas apni ek limit hai, `Guard`, jo suni hui baat likh leti hai. Wo `statement` se mili har list ko khaali bhi kar deta hai. Din kabhi peeche nahi jaate.

Python mein method ka naam `add_limit` hai.
