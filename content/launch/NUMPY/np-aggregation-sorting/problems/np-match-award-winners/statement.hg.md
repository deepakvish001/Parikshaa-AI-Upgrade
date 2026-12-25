Hostel cricket league mein `n` batters hain, number `1` se `n` tak, aur `m` matches. Score table ki row `i` mein batter `i` ke runs hain, har match ka ek column.

- Har match ka **award** top scorer ko milta hai. Batters senior se junior ke order mein likhe hain, aur agar kai batters ka top score barabar ho, to **sabse junior** (sabse bada number) ko milta hai.
- League ka **best match** wo hai jisme sabse bada single score bana. Agar kai matches mein wahi score ho, to **sabse pehla** lo.

**`awards(runs)` likho.** `runs` shape `(n, m)` ka 2D integer NumPy array hai. Ek pair return karo: `m` batter numbers ka array (`1` se), aur best match ka number (`1` se).
