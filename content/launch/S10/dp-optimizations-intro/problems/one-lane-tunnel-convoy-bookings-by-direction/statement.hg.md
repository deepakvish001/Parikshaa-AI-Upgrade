Tunnel bookings aise accept karo ki kul kamai sabse badi ho. Ek waqt me ek hi convoy andar ho sakti hai.

- `n` bookings hain. Booking `i` minute `start[i]` se `end[i]` tak, direction `way[i]` (`0` upar, `1` neeche) me tunnel leti hai aur `pay[i]` rupaye deti hai.
- Har booking jaisi hai waisi accept ya refuse hoti hai.
- Agli accepted convoy **same direction** ki ho to wo pichhli ke khatam hone wale minute se ya baad me shuru ho sakti hai.
- **Doosri direction** ki ho to pichhli ke khatam hone ke `gap` ya zyada minute baad hi.

**Sabse badi total kamai batao.**

Function `bestPay(n, gap, start, end, pay, way)` likho (Python aur C me: `best_pay`).
