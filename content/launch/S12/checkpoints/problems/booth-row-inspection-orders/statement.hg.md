Ek road par `n` voting booths hain, kram se `1` se `n` tak numbered. Election se pehle ek observer har booth theek ek baar inspect karti hai, har ghante ek booth, ghante `1, 2, ..., n` me.

Ghante `1` me wo kisi bhi booth se shuru kar sakti hai. Uske baad har naya booth **pehle se inspect ho chuke booths ke hisse ke bilkul bagal me** hona chahiye: theek baayein ya theek daayein. (Hisse ke ek sire se doosre sire tak jaane me time nahi lagta.) Booth `i` sirf kuch ghanton me taiyaar rehta hai: use aise ghante `t` me inspect karna hai ki `a_i ≤ t ≤ b_i`.

**Valid inspection kram gino.** Do kram alag hain agar kisi ghante me alag booth inspect hota hai. Ginti modulo `1000000007` do.

Function `countOrders(a, b)` likho (Python aur C me: `count_orders`).
