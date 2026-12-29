`struct BusTime { int hour; int minute; };` ke liye `operator>>` aur `operator<<` likho; isme `HH:MM` wala time hai (do digits, colon, do digits).

- `in >> t` stream `in` se `07:05` jaisa ek time `t` mein padhta hai.
- `out << t` `t` ko usi form mein stream `out` par likhta hai.
- Dono chain chalne dein, jaise `in >> a >> b` aur `out << a << " to " << b`.

Program likha hua hai: har bus ka start aur end padhta hai, line pehle string stream mein likhta hai, phir trip ke minutes ke saath print karta hai.
