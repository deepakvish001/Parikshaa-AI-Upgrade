**`t` ticket numbers me har ek ke liye `LUCKY` print karo agar digits ka sum prime hai, warna `PLAIN`.**

Jaise 2003 ka digit sum 2 + 0 + 0 + 3 = 5, aur 5 prime hai, to `LUCKY`. 121 ka 1 + 2 + 1 = 4, aur 4 = 2 × 2 prime nahi. **1 prime nahi hai**, to ticket 10 (digit sum 1) `PLAIN`.

Do functions likho:

- `digitSum(n)` `n` ke digits ka sum return karta hai;
- `isPrime(x)` true return karta hai agar `x` prime hai.

Ticket lucky hai jab `isPrime(digitSum(n))` true ho.

Numbers 10^18 tak ho sakte hain, to 32-bit `int` me fit nahi.
