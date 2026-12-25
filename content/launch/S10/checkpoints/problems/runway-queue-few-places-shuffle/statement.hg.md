`n` planes ek runway ka intezaar kar rahe hain. Unke number queue me lagne ke kram me `1` se `n` hain. Plane `i` minute `r_i` se taiyaar hai aur uska type `t_i` hai, `1` se `c` tak.

Type `x` ke plane ke udne ke baad agla plane, jiska type `y` hai, kam se kam `sep[x][y]` minute baad hi ud sakta hai. Sirf theek pehle wala plane matter karta hai. Plane taiyaar hone se pehle bhi nahi ud sakta. Pehla plane taiyaar hote hi ud sakta hai.

Tower kram badal sakta hai, par thoda hi. Plane `i` **zyada se zyada `a` jagah aage aur zyada se zyada `b` jagah peeche** ja sakta hai: agar wo `p`-th udta hai, to `i - a ≤ p ≤ i + b`.

**Aakhri take-off ka sabse chhota possible minute batao.** Take-off me khud koi time nahi lagta, aur queue wala kram hamesha allowed hai.

Function `lastTakeoff(a, b, sep, ready, type)` likho (Python aur C me: `last_takeoff`) jo ye minute lautaye.
