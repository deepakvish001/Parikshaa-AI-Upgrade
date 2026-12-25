Ek ticket counter ne `n` bookings likhi. Booking `i` station code `src[i]` se station code `dst[i]` tak ke safar ki hai.

Koi booking **lonely** hai agar ek bhi booking ulti taraf, `dst[i]` se `src[i]`, nahi jaati. Do stations ka joda **two-way** hai agar unke beech dono taraf kam se kam ek booking hai. Two-way jode ko ek hi baar gino, chahe uski kitni bhi bookings hon.

**Lonely bookings ki ginti aur two-way jodon ki ginti batao.**

Function `oneWayBookings(n, src, dst)` likho (Python aur C me: `one_way_bookings`) jo ye do numbers lautaye.
