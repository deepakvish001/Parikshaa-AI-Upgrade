Ek bus stand har time `HH:MM` likhta hai: hamesha do digits, colon aur do digits. Program ise `struct BusTime { int hour; int minute; };` mein rakhta hai.

**`BusTime` ke liye `operator>>` aur `operator<<` likho.** `in >> t` stream `in` se `07:05` jaisa ek time padh kar `t` mein rakhta hai. `out << t` stream `out` mein `t` ko usi form mein likhta hai. Dono mein chain chalni chahiye, jaise `in >> a >> b` aur `out << a << " to " << b`.

Unke aas paas ka program likha hua hai. Har bus ke liye wo start aur end padhta hai, line pehle ek string stream mein likhta hai, aur phir trip ke minutes ke saath print karta hai.
