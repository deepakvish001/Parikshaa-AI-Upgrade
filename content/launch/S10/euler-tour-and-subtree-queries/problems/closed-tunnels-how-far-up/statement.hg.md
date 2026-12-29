Tree me khuli tunnels se kitna upar ja sakte ho, ye nikaalo.

- `n` villages tree banate hain. Village `1` me hospital hai. Har doosre village `v` se ek tunnel upper village `parent[v]` tak hai, aur upar jaate jaate village `1` hi aata hai.
- Shuru me saari tunnels khuli hain.

Phir `q` events hote hain:

- `1 v` (`v ≠ 1`): `v` aur `parent[v]` ke beech ki tunnel ki state badalti hai: khuli band, band khuli.
- `2 v`: village `v` wali ambulance **sirf upar** jaati hai, khuli tunnels se.

**Har type 2 event ke liye village `1` ke sabse paas wala village batao jahan wo pahunch sakti hai.**

Function `highestReach(n, parent, events)` likho (Python aur C me: `highest_reach`) jo har type 2 event ka ek village lautaye.
