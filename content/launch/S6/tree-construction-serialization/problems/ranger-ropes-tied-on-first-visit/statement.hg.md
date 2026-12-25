Ek forest camp me pedon par `n` platforms hain, seedhiyon (ladders) se jude. Har platform se zyada se zyada ek ladder neeche **left** platform tak aur ek **right** platform tak jaati hai. Platform `1` sabse ooncha hai.

Ranger ko saare platforms dekhne hain, par uski yaaddasht kamzor hai aur paas me notebook nahi. Isliye wo platform `1` se ye niyam chalati hai. Wo platform `P` par khadi hai.

- Agar `P` ki left ladder nahi hai, to wo uske right raaste (ladder ya rassi) se aage badhti hai.
- Warna wo platform `Q` dhoondhti hai: `P` ki left ladder se ek kadam neeche, phir jahan tak ho sake right ladders se neeche (`P` tak wapas jaane wali rassi kabhi use nahi karti).
  - Agar `Q` se `P` tak rassi nahi hai, to wo `Q` se `P` tak **rassi baandhti** hai aur `P` ke left me neeche jaati hai.
  - Agar `Q` par wo rassi pehle se hai, to wo use **khol** deti hai aur `P` ke right raaste se aage badhti hai.

Rassi `Q` ke right raaste ka kaam karti hai. Jab aage koi right raasta nahi bachta, wo ruk jaati hai.

**Har platform ke liye batao ki jab wo pehli baar us par khadi hoti hai, tab kitni rassiyan bandhi hoti hain** (wahan nayi rassi baandhne se pehle).

Function `ropesSeen(n, left, right)` likho (Python aur C me: `ropes_seen`).
