**Alert router ko phir se banao**, taaki wo kisi bhi tarah ke kitne bhi channels ko bhej sake, har ek apni settings ke saath.

Starter ka `OldRouter` ek phone, ek mailbox aur ek pager ke liye chalta hai. Teeno ki settings wo khud rakhta hai, isliye doosre phone ya nayi tarah ke channel ki usme jagah nahi.

Do interfaces diye hue hain. `Wire` mein `post(to, text)` hai, jo text sach mein bhejta hai. `Channel` mein `deliver(level, text)` hai, jo `true` return karta hai jab channel ne alert le liya.

- `SmsChannel(wire, phone, most)`: `text` ke pehle `most` characters `phone` par post karta hai (chhota ho to poora). `true` return karta hai.
- `MailChannel(wire, address, tag)`: `address` par `[tag] text` post karta hai. `true` return karta hai.
- `PagerChannel(wire, number, least)`: `level` kam se kam `least` ho to `number` par `L<level> text` post karta hai, jaise `L4 pump stopped`, aur `true` return karta hai. Warna kuch post nahi karta aur `false` return karta hai.
- `AlertRouter()` bina channels ke shuru hota hai:
  - `attach(name, channel)` channel ko ek naam se jodta hai aur `true` return karta hai. Naam istemal mein ho to kuch nahi badalta aur `false` return hota hai.
  - `detach(name)` channel hatata hai; aisa naam na ho to `false`.
  - `send(level, text)` alert har channel ko **theek ek baar** deta hai, jodne ke kram mein, aur usi kram mein un naamon ki list return karta hai jinhone use liya.

`detach` ke baad phir se joda gaya naam aakhir mein jaata hai. Program apna ek channel bhi jodta hai, jise router ne kabhi dekha nahi.

Python mein methods ke naam `set_sms`, `set_mail` aur `set_pager` hain.
