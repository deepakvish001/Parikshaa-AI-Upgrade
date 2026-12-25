Festival mein `n` dance teams score board par hain. Team ek `Team` hai jisme `name`, `points` aur `faults` hain. Team `a` team `b` se upar hoti hai jab:

1. `a` ke points **zyada** hon;
2. points barabar hon to `a` ke faults **kam** hon;
3. dono barabar hon to `a` ka naam dictionary order mein **pehle** aaye.

**`bool operator<(const Team& a, const Team& b)` likho** jo `true` de jab `a` `b` se upar ho.

Struct `Team { string name; int points; int faults; };` aur `main` likhe hue hain. `main` teams ko `set<Team>` mein rakhta hai, to pehla element leader hai. Kisi ek team ke har badlaav ke baad wo leader aur sabse neeche wali team print karta hai.
