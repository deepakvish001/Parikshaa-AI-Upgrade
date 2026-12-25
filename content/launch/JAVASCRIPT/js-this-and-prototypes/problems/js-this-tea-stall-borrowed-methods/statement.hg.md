Ek chai company ka ek head stall aur `n` chhote stalls hain. Har stall mein `name`, bike hue `cups` aur `money` hai. Methods `sell(cups, price)`, `refund(amount)` aur `board()` sirf head stall object ke paas hain. Chhote stalls **sealed** hain: un par koi nayi property nahi jud sakti.

**Do functions likho.**

1. `borrow(owner, method, stall, args)`: `owner` ka wo method chalao jiska name string `method` mein hai, **`stall` ke liye**, aur array `args` ke items ko uske arguments banao. Jo wo return kare wahi return karo. `stall` khud head stall bhi ho sakta hai.
2. `slipText(slip)`: order slip array nahi hai. Usme `length` hai aur ingredients keys `0`, `1`, ... par hain. Pehle `length` ingredients ko `+` se jod kar return karo. `length` se aage ki keys purani likhawat hain, unhe mat gino. Khali slip par empty string do.
