Ek chemist `m` ovens me aur ek khuli shelf par crystals sukhata hai. Oven `j` me shuru me `p_j` places hain, aur har place me ek crystal aata hai. Shelf par jitne chaaho utne crystals aa sakte hain.

Har crystal ke apne prices hain: shelf par sukhane ke `s` coins, aur oven `j` me sukhane ke `c_j` coins.

Phir ek ke baad ek `q` events hote hain, do tarah ke:

- `1 s c_1 ... c_m`: in prices wala ek naya crystal aata hai;
- `2 j`: oven `j` me ek place badh jaata hai.

Sukhana saare events ke baad hi shuru hota hai, isliye **har event ke baad poora plan badal sakta hai**: koi bhi crystal shelf par ya kisi bhi aise oven me ja sakta hai jisme khaali place ho. Hilane ka koi price nahi. Plan ka price ab tak aaye saare crystals ke prices ka jod hai, har ek apni jagah par.

**Har event ke baad plan ka sabse kam price nikaalo.**

Function `ovenCosts(m, places, events)` likho (Python aur C me: `oven_costs`) jo har event ke baad ka price lautaye.
