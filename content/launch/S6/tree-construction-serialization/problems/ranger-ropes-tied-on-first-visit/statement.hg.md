Ek ranger rassiyan baandh aur khol kar `n` platforms wale binary tree me ghoomti hai. Har platform ke liye batao ki jab wo pehli baar us par hoti hai tab kitni rassiyan bandhi hain.

Har platform se zyada se zyada ek ladder neeche **left** aur ek **right** platform tak jaati hai. Platform `1` sabse ooncha hai, wahin se shuru. `P` par khade hokar:

- `P` ki left ladder na ho to wo right raaste (ladder ya rassi) se aage jaati hai.
- Warna `Q` dhoondhti hai: `P` ki left ladder se ek kadam neeche, phir jahan tak ho sake right ladders se neeche (`P` tak wali rassi use nahi karti).
  - `Q` se `P` tak rassi na ho to wo `Q` se `P` tak **baandhti** hai aur `P` ke left me jaati hai.
  - `Q` par wo rassi pehle se ho to use **khol** deti hai aur `P` ke right raaste se aage jaati hai.

Rassi `Q` ke right raaste ka kaam karti hai. Aage right raasta na bache to wo ruk jaati hai.

**Har platform ke liye pehli visit par bandhi rassiyon ki ginti lautao** (wahan nayi baandhne se pehle).

Function `ropesSeen(n, left, right)` likho (Python aur C me: `ropes_seen`).
