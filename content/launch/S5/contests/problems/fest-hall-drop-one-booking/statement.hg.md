College fest me ek hi practice hall hai. Aaj wo minute `0` se minute `T` tak khula hai. `n` bookings hain. Booking `i` hall ko minute `s[i]` se minute `e[i]` tak busy rakhti hai. Bookings overlap ho sakti hain, kyunki do clubs hall share kar sakte hain.

Drama club ko hall lagataar zyada se zyada der tak **khaali** chahiye. Fest secretary unhe **theek ek booking cancel** karne deta hai.

Free stretch din ka wo hissa hai, minute `x` se minute `y` tak, jiske beech koi bachi hui booking nahi hai. Uski length `y - x` hai. Jo booking minute `x` par khatam hoti hai, wo hall ko `x` se free chhodti hai.

**Sabse lamba free stretch kitna mil sakta hai aur uske liye kaunsi booking cancel karni hai, ye batao.** Bookings input ke kram me `1` se `n` tak numbered hain. Agar kai bookings se utna hi lamba stretch milta hai, to sabse chhota number lo.

Function `bestCancel(n, T, s, e)` likho (Python aur C me: `best_cancel`) jo length aur booking number lautaye.
