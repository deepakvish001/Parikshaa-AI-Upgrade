Pahad ki ek tunnel me ek hi lane hai, isliye ek waqt me sirf ek convoy andar ho sakta hai. `n` bookings hain. Booking `i` tunnel ko minute `start[i]` se minute `end[i]` tak chahti hai, direction `way[i]` me jaati hai (`0` uphill, `1` downhill) aur `pay[i]` rupaye deti hai. Har booking ko jaisi hai waisi accept ya refuse karna hai.

- Agar agla accepted convoy **usi direction** me jaata hai, to wo usi minute shuru ho sakta hai jab pichhla khatam ho, ya baad me.
- Agar wo **ulti direction** me jaata hai, to pehle dhuan saaf hona chahiye: wo pichhle ke khatam hone ke `gap` ya zyada minute baad hi shuru ho sakta hai.

**Accepted bookings ka sabse bada total pay batao.**

Function `bestPay(n, gap, start, end, pay, way)` likho (Python aur C me: `best_pay`).
