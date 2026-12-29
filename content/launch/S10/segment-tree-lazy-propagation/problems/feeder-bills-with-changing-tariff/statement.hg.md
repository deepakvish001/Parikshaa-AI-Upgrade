Time ke saath badhte bills sambhalo, aur range se bakaya total jama karo.

`n` feeders hain, feeder `i` lagaatar `power[i]` kW leta hai. **Tariff** 1 kW ke 1 ghante ki rupaye me keemat hai, sabke liye same. Shuru me tariff `1` aur har bill zero.

`q` events hain, kram se:

- `1 l r v`: `l` se `r` ka har feeder ab `v` kW leta hai.
- `2 c`: tariff `c` rupaye ho jaata hai.
- `3 h`: `h` ghante beette hain. Har bill abhi ki power · abhi ka tariff · `h` se badhta hai.
- `4 l r`: **feeders `l` se `r` ke bakaya bills ka total nikaalo.** Wo chuka diye jaate hain, to wo bills zero.

Sirf event 3 bills me paisa jodta hai. Power ya tariff badalne se beet chuke ghante nahi badalte.

Function `dueBills(n, power, ops)` likho (Python aur C me: `due_bills`) jo har type 4 event par jama rakam lautaye.
