Range ke wo numbers gino jinme `k` jodne par carry ka lamba run nahi banta.

- Har purana ticket number `x` ban jaata hai `x + k`.
- Addition columns me hota hai, aakhri digit se pehle ki taraf, haath se karne jaisa.
- Column **carry** karta hai agar uske do digits aur aane wala carry milkar `10` ya zyada banein. Chhote number ke missing digits zero hain.
- Ticket **safe** hai agar `k` jodne par kabhi bhi **lagataar `c` se zyada columns** carry na karein.

**`l` se `r` tak (dono shaamil) ke safe tickets gino.**

Function `safeTickets(l, r, k, c)` likho (Python aur C me: `safe_tickets`) jo ye ginti lautaye.
