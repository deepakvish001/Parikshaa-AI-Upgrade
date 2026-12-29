Ek customs broker dhundhle fax se invoices padhta hai. Padhne wala program kabhi kabhi ek digit ko doosra samajh leta hai: 1 ko 7, 3 ko 8. Wo digit na khota hai na jodta hai. Jab invoice ka hisaab nahi milta, clerk sab kuch haath se dobara jodta hai aur galat number dhoondhta hai. Isme das minute lagte hain, aur jahaaz rukta nahi.

Invoice ek dict hai jisme `lines` hain, har ek mein `qty`, `price` aur `amount`, aur saath mein `subtotal`, `freight`, `discount` aur `total`. Paisa poore cents mein hai. Hisaab tab **milta** hai jab ye sab sach ho:

- har line mein `qty` guna `price` hi `amount` hai;
- saari lines ke amounts milkar `subtotal` hain;
- `subtotal` plus `freight` minus `discount` hi `total` hai.

**`find_slip(invoice)` likho.** Aisa dict return karo jisme `ok` aur `fixes` ho:

- `ok` tab `True` hai jab invoice jaisa padha gaya waisa hi hisaab milta hai. Tab `fixes` khaali list hai.
- Warna `fixes` mein har wo tareeka hai jisse **ek number ka ek digit** badal kar poore invoice ka hisaab mil jaaye. Fix hai `{"field": ..., "line": ..., "value": ...}`: number ka naam, uski line 1 se gin kar, ya neeche ke chaar numbers ke liye 0, aur theek ki hui value.

Number mein digits ki ginti wahi rehti hai, isliye ek se zyada digit wala number theek hone ke baad 0 se shuru nahi ho sakta. Kabhi kai fixes hote hain, aur clerk sirf wahi jagahein dekhta hai. Kabhi ek bhi nahi: tab ek se zyada digit galat hain. Fixes ka kram maayne nahi rakhta, function ke aas paas ka program unhe sort karta hai.
