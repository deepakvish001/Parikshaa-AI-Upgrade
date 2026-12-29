**`q` events me se har ek ke baad saare crystals rakhne ka sabse kam price batao.** `m` ovens aur ek khuli shelf hai. Oven `j` me shuru me `p_j` places hain, har place me ek crystal. Shelf par jagah ki limit nahi.

Har crystal ka shelf par kharch `s` coins aur oven `j` me `c_j` coins hai. Events:

- `1 s c_1 ... c_m`: in prices wala naya crystal aata hai;
- `2 j`: oven `j` me ek place badhta hai.

Sukhana saare events ke baad hi shuru hota hai, to **har event ke baad poora plan badal sakta hai**: koi bhi crystal shelf par ya kisi bhi khaali place wale oven me muft ja sakta hai. Plan ka price ab tak ke saare crystals ke prices ka sum hai.

`ovenCosts(m, places, events)` likho (Python aur C me: `oven_costs`) jo har event ke baad ka price lautaye.
