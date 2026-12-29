`Desk` aur `NightDesk extends Desk` likho. Desk **visit slip par likhe** (`Patient` ya `Child`) ke hisaab se charge karta hai, chahe saamne bachcha ho. `Patient` (`final int age` ke saath) aur `Child extends Patient` likhe hue hain.

- `long fee(Patient p)`: day desk par `100 + p.age`
- `long fee(Child c)`: day desk par `40 + c.age`
- `long collected()`: is desk object ki lautayi saari fees ka sum

Night desk par wahi patient slip `50` mehengi aur wahi child slip `20` mehengi.

Program dono desks ko `Desk` type ke variables mein rakhta hai. Visit `v d s a` hai: desk `d` (`D` day, `N` night), slip `s`, age `a`. Slip `P` matlab `Patient` held as `Patient`, `C` `Child` held as `Child`, `H` `Child` jo `Patient` variable mein hai. Line `t` dono desks ka paisa maangti hai.
