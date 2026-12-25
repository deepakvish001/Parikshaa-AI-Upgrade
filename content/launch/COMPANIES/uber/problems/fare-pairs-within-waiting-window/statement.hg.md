Ek cab company ke paas ek din ki `n` bookings hain. Booking `i` minute `t[i]` par hui thi, aur uska fare `f[i]` rupaye hai. Bookings samay ke kram me **nahi** di gayi hain.

Company do bookings ko **ek shared bill** par tabhi daal sakti hai jab dono baatein sach hon:

1. unke minutes me antar **zyada se zyada `w`** ho, aur
2. dono fares ka jod `m` ka multiple ho (taaki bill `m` value ke poore notes me bant jaaye).

**Aisi booking pairs gino jo ek bill share kar sakti hain.** Pair do alag bookings ka hota hai, aur `(i, j)` aur `(j, i)` ek hi pair hain.

Function `countPairs(t, f, m, w)` likho (Python aur C me: `count_pairs`) jo ye ginti lautaye.
