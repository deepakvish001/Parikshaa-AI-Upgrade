Aisa ticket collection design karo jisme jodna, cancel karna aur random draw O(1) me ho, aur ek fan ke kai tickets ho sakein.

Tickets places `0, 1, 2, ...` ki ek line me bina gap ke rehte hain.

- `buy(fan)`: is fan ka naya ticket line ke **aakhir** me rakha jaata hai. Lautao ki fan ke paas ab kitne tickets hain.
- `refund(fan)`: fan ke paas koi ticket nahi to `0` lautao. Warna wo ticket cancel karo jo is fan ne, bache hue me se, **sabse haal me khareeda** tha, chahe wo kahin bhi ho. Line ke **aakhir** wala ticket khaali jagah me aa jaata hai (cancel hua ticket aakhir me hi tha to kuch nahi hilta). `1` lautao.
- `draw(r)`: place `r % size` wale ticket ka fan lautao, jahan `size` tickets ki ginti hai. Ticket wahi rehta hai. Koi ticket na ho to `-1`.

Zyada tickets wala fan zyada places bharta hai, isliye uske jeetne ka chance zyada hai. Random number `r` tumhe diya jaata hai.

**Class `FanRaffle` likho**, khaali constructor aur ye teen methods ke saath, har ek O(1) average time me. C me naam `raffle_new`, `raffle_buy`, `raffle_refund` aur `raffle_draw` hain.
