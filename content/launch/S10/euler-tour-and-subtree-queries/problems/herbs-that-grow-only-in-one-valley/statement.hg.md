Wo herb kinds gino jo sirf diye village ke neeche ugti hain.

- `n` villages ka tree hai, village `1` upar; har doosre village `v` se ek raasta `parent[v]` tak.
- `u` `v` ke **neeche** hai agar `u` se upar jaate hue `v` aata ho; `v` khud bhi.
- Shuru me village `v` me kind `herb[v]` ugti hai.
- Kind **`v` ki local** hai agar kam se kam ek village use ugata ho aur **use ugane wala har village `v` ke neeche ho**.

`q` events hain:

- `1 v c`: village `v` ab se kind `c` ugata hai (wahi kind bhi ho sakti hai).
- `2 v`: **`v` ki kitni local kinds hain?**

Function `localHerbs(n, parent, herb, events)` likho (Python aur C me: `local_herbs`) jo har type 2 event ki ek ginti lautaye.
