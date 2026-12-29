`bool operator<(const Team& a, const Team& b)` likho jo `true` de jab dance score board par team `a`, team `b` se upar ho.

`a`, `b` se upar hai jab:
1. `a` ke points **zyada** hain;
2. points barabar hon to `a` ke faults **kam** hain;
3. dono barabar hon to `a` ka naam dictionary order mein **pehle** aata hai.

Struct `Team { string name; int points; int faults; };` aur `main` likhe hue hain. `main` `n` teams ko `set<Team>` mein rakhta hai, isliye pehla element leader hai. Har team change ke baad wo leader aur sabse neeche wali team print karta hai.
