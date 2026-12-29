**Gino ki observer `n` booths ko kitne valid kramon me inspect kar sakti hai, modulo `1000000007`.**

- Booths ek road par hain, kram se `1` se `n` tak numbered.
- Har booth theek ek baar inspect hota hai, har ghante ek booth, ghante `1, 2, ..., n` me.
- Ghante `1` me observer kisi bhi booth se shuru kar sakti hai.
- Uske baad har naya booth **pehle se inspect ho chuke hisse ke bilkul bagal me** hona chahiye: theek baayein ya theek daayein. Hisse ke ek sire se doosre sire tak jaane me time nahi lagta.
- Booth `i` ko aise ghante `t` me inspect karna hai ki `a_i ≤ t ≤ b_i`.
- Do kram alag hain agar kisi ghante me alag booth inspect hota hai.

Function `countOrders(a, b)` likho (Python aur C me: `count_orders`).
