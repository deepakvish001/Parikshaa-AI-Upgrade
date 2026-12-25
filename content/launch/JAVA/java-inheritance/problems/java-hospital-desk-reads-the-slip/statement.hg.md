Ek hospital mein day desk aur night desk hain. Visit slip par `Patient` ya `Child` likha hota hai, aur desk **slip par jo likha hai** usi se chalta hai, chahe saamne khada insaan bachcha ho. Classes `Patient` (jisme `final int age` hai) aur `Child extends Patient` likhi hui hain.

**Classes `Desk` aur `NightDesk extends Desk` likho.** Har ek mein:
- `long fee(Patient p)`: day desk par `100 + p.age`
- `long fee(Child c)`: day desk par `40 + c.age`
- `long collected()`: is desk object ne ab tak jitni fees return ki hain unka sum

Night desk par wahi patient slip `50` zyada aur wahi child slip `20` zyada ki hoti hai.

Program dono desks ko `Desk` type ke variables mein rakhta hai. Visit hai `v d s a`: desk `d` (`D` day, `N` night), slip `s`, age `a`. Slip `P` matlab `Patient` jo `Patient` ki tarah rakha hai, `C` matlab `Child` jo `Child` ki tarah rakha hai, aur `H` matlab `Child` jo `Patient` variable mein rakha hai. Line `t` dono desks ka paisa poochti hai.
