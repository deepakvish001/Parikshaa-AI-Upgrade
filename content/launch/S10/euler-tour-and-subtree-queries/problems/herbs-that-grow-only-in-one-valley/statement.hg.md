Ek pahadi ilake me `n` gaon hain. Gaon `1` sabse upar hai, aur baaki har gaon `v` se ek raasta `parent[v]` tak upar jaata hai, to gaon ek tree banate hain. Gaon `u`, `v` ke **neeche** hai agar `u` se upar jaate hue `v` aata hai; `v` khud bhi gina jaata hai.

Har gaon ek kism ki jadi-booti ugaata hai. Shuru me gaon `v` kism `herb[v]` ugaata hai.

Koi kism **`v` ki local** hai agar kam se kam ek gaon use ugaata hai aur **use ugaane wala har gaon `v` ke neeche hai**.

`q` events hote hain:

- `1 v c`: gaon `v` apni jadi-booti band karke ab se kism `c` ugaata hai (`c` wahi kism bhi ho sakti hai).
- `2 v`: **`v` ki local kismein kitni hain?**

Function `localHerbs(n, parent, herb, events)` likho (Python aur C me: `local_herbs`) jo type 2 ke har event ke liye ek count lautaye.
