Points board rakho aur har badlav ke baad leader batao; barabari me wo jiske paas ye total sabse der se hai.

Rider pehli baar points milne par board par aata hai, `0` se shuru karke. Points jud bhi sakte hain aur kat bhi sakte hain, to total negative bhi ho sakta hai.

**Leader** wo rider hai jiska total sabse bada hai. Agar kai riders ka yahi total hai, to leader wo hai jiske paas **ye total sabse der se** hai: rider ka total utna purana hai jitna uska aakhri badlav.

- `add(rider, points)`: rider ke total me `points` jodo. Leader lautao.
- `leave(rider)`: rider board par ho to use hata do. Leader lautao, ya board khaali ho to `0`.

Jo rider dobara aata hai wo `0` se shuru karta hai.

**Class `RiderBoard` likho**, constructor `RiderBoard()` aur ye do methods ke saath. Kisi call me saare riders nahi padhne. C me constructor `board_new` hai.
