Ek pahadi zile me `n` gaon hain. Gaon `1` me bada hospital hai. Baaki har gaon `v` ek tunnel se apne **upar wale gaon** `parent[v]` se juda hai, aur baar-baar upar jaane par hamesha gaon `1` aata hai.

Shuru me har tunnel khuli hai. Phir `q` events ek-ek karke hote hain:

- `1 v` (jahan `v ≠ 1`): `v` aur `parent[v]` ke beech ki tunnel ki haalat badalti hai. Khuli tunnel band ho jaati hai, aur band tunnel phir khul jaati hai.
- `2 v`: ek ambulance gaon `v` me khadi hai. Wo **sirf upar ki taraf**, khuli tunnels se chalti hai.

**Type 2 ke har event ke liye batao ki ambulance gaon `1` ke sabse paas kis gaon tak pahunch sakti hai.**

Function `highestReach(n, parent, events)` likho (Python aur C me: `highest_reach`) jo type 2 ke har event ke liye ek gaon lautaye.
