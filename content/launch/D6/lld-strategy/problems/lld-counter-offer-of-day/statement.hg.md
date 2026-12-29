**`NoOffer`, `FlatOff`, `PercentOff` aur `Counter` classes likho**, taaki dukaan ka counter apna offer kabhi bhi badal sake.

`Offer` interface diya hua hai. Usme ek method hai, `priceAfter(total)`: `total` rupaye ke saamaan par customer kitna deta hai.

- `NoOffer()`: customer poora `total` deta hai.
- `FlatOff(amount)`: customer `amount` kam deta hai, par `0` se kam kabhi nahi.
- `PercentOff(percent)`: `total` ka `percent` % kam hota hai. Jo hissa kam hota hai wo neeche round hota hai.
- `Counter(offer)` ke paas ek waqt par ek offer hota hai, aur teen methods:
  - `setOffer(offer)` purane offer ki jagah doosra rakhta hai.
  - `bill(total)` batata hai ki is waqt ke offer se ye customer kitna dega.
  - `earned()` un sab ka jod deta hai jo is counter par `bill` ne return kiya, pehle bill se pehle `0`. Baad mein offer badalne se purane bill nahi badalte.

Dukaan mein do counter hain, aur har ek ka apna offer aur apni kamaai hai.

Tumhari classes ke aas paas ke program ke paas apna ek offer bhi hai, `HalfAbove`. Wo use baaki sab ki tarah hi tumhare `Counter` ko deta hai. Isliye `Counter` ye na pooche ki offer kis class ka hai.

Python mein methods ke naam `price_after` aur `set_offer` hain.
