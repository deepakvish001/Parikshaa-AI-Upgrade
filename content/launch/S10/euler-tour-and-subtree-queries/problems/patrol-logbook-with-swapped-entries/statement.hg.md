Har swap ke baad batao ki villages ki list mumkin DFS visiting order hai ya nahi.

- `n` villages `n - 1` roads se tree banate hain. Village `1` check post hai; har doosre village `v` se road upper village `parent[v]` tak.
- Patrol village `1` se shuru karke har village jaata hai. Road se neeche jaane ke baad **wo tabhi upar lautta hai jab us road ke neeche ke saare villages ho chuke hon**. Neeche ki roads kisi bhi order me.
- `log` me saare `n` villages ek-ek baar hain. Wo **possible** hai agar bilkul pehli visit ka order ho sake.

`q` corrections hain: `(i, j)` positions `i` aur `j` ki entries badal deta hai (positions 1 se). Swaps bane rehte hain.

**Har correction ke baad batao ki log possible hai ya nahi.**

Function `checkLog(n, parent, log, swaps)` likho (Python aur C me: `check_log`) jo har correction ke liye possible ho to `1`, warna `0` lautaye.
