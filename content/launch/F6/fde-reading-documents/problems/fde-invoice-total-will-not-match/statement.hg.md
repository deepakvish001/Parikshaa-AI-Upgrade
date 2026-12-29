Har wo tareeka dhoondho jisse ek number ka ek digit badal kar invoice ka hisaab mil jaaye.

Customs broker dhundhle fax se invoices padhta hai. Padhne wala program kabhi 1 ko 7, ya 3 ko 8 samajh leta hai. Digit wo na khota hai na jodta hai.

Invoice ek dict hai jisme `lines` hain, har ek mein `qty`, `price` aur `amount`, aur saath mein `subtotal`, `freight`, `discount` aur `total`. Paisa poore cents mein hai. Hisaab tab **milta** hai jab ye sab sach ho:

- har line mein `qty` guna `price` hi `amount` hai;
- saari lines ke amounts milkar `subtotal` hain;
- `subtotal` plus `freight` minus `discount` hi `total` hai.

**`find_slip(invoice)` likho.** Ek dict **return karo** jisme `ok` aur `fixes` ho:

- Invoice jaisa padha gaya waisa hi hisaab mile to `ok` `True` hai aur `fixes` khaali list.
- Warna `ok` `False` hai, aur `fixes` mein har wo tareeka hai jisse **ek number ka ek digit** badal kar poore invoice ka hisaab mil jaaye. Ek bhi na ho to wo khaali hai.

Fix hai `{"field": ..., "line": ..., "value": ...}`:

- `field`: number ka naam;
- `line`: neeche ke chaar numbers ke liye 0, warna uski line 1 se gin kar;
- `value`: theek ki hui value.

Number mein digits ki ginti wahi rehti hai, isliye ek se zyada digit wala number theek hone ke baad 0 se shuru nahi ho sakta. Fixes ka kram maayne nahi rakhta.
