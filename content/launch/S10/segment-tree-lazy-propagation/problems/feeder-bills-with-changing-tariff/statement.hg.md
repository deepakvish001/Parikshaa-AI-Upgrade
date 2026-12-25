Ek distribution company `n` feeders ko bijli deti hai. Feeder `i` lagataar `power[i]` kW leta hai. **Tariff** 1 kW ko 1 ghante dene ki rupees me keemat hai, jo sab feeders ke liye ek hai. Shuru me tariff `1` hai aur har bill zero hai.

Phir `q` events is kram me hote hain:

- `1 l r v`: `l` se `r` tak ka har feeder ab `v` kW leta hai.
- `2 c`: tariff ab `c` rupees ho jaata hai.
- `3 h`: `h` ghante beet jaate hain. Har feeder ka bill uski abhi ki power · abhi ka tariff · `h` se badhta hai.
- `4 l r`: collector feeders `l` se `r` tak jaata hai. **Unke bina bhare bills ka total batao.** Wo bhar dete hain, to unke bill zero ho jaate hain.

Sirf event 3 bills me paisa jodta hai. Power ya tariff badalne se beet chuke ghante kabhi nahi badalte.

Function `dueBills(n, power, ops)` likho (Python aur C me: `due_bills`) jo type 4 ke har event par jama hua paisa lautaye.
