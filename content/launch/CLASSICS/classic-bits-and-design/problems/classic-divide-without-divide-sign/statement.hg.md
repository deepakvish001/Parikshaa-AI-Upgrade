**`t` pairs me se har ek ke liye multiplication, division ya remainder use kiye bina quotient `a / b` nikalo.** Dono signed 32-bit integers hain. Jod, ghata, compare aur shift kar sakte ho.

Quotient zero ki taraf kaata jata hai: `-7 / 2` ka jawab `-3` hai. Ek case 32 bits me nahi aata: `-2147483648 / -1`; uske liye `2147483647` do.

Function `fullShares(a, b)` likho (Python aur C me: `full_shares`) jo quotient lautaye.
