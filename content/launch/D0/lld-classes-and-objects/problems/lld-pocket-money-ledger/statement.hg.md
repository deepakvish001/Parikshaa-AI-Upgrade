**`Ledger` class likho**: wo notebook jisme baccha apni pocket money likhta hai.

- `Ledger(owner)`: `owner` naam ke bacche ki nayi notebook, 0 rupaye aur koi line nahi.
- `owner()`: jo naam diya gaya tha.
- `earn(amount, note)`: `amount` rupaye andar aate hain.
- `spend(amount, note)`: `amount` rupaye bahar jaate hain. `true` return karta hai. Balance `amount` se kam ho to `false` return karta hai aur kuch nahi badalta; koi line nahi likhi jaati.
- `sendTo(other, amount)`: doosre `Ledger` ko paise deta hai. `true` return karta hai. Balance `amount` se kam ho, ya `other` **yahi ledger khud** ho, to `false` return karta hai aur kuch nahi badalta.
- `balance()`: kitne rupaye bache hain.
- `history()`: saari lines, sabse purani pehle, texts ki **ek nayi list** mein.

Har line `+amount note balance` ya `-amount note balance` hai, balance us line ke baad ka: `+50 gift 50`. `sendTo` mein bhejne wala note mein `to_` aur doosre ledger ka owner likhta hai, lene wala `from_` aur bhejne wale ka owner.

Program ko `history()` se jo bhi list milti hai use wo khaali kar deta hai. Tumhare ledger ko iska pata bhi nahi chalna chahiye.

Ek bacche ki kai notebooks ho sakti hain. **Do ledgers kabhi barabar nahi hote**, owner aur lines ek jaise hon tab bhi, isliye apni koi equality mat likho. Program ledgers par label lagata hai, ek map se jiski keys ledger objects hain.

Python mein method ka naam `send_to` hai.
