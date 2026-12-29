Flags lagne aur hatne par batao ki do teams me se har ek kitni poori rows, columns aur diagonals hold karti hai.

Do teams, `1` aur `2`, ek `n × n` grid par khelti hain. **Line** matlab ek poori row, ek poora column ya do lambe diagonals me se ek. Team ek line **hold** karti hai jab us line ke har square par usi team ka flag ho.

- `place(row, col, team)`: square par team ka flag lagao. Wahan pehle se flag ho to use pehle hata do. Lautao ki `team` ab kitni lines hold karti hai.
- `lift(row, col)`: square se flag hatao, agar hai. Lautao ki isse kitni hold ki hui lines **tooti**.

**Class `FlagGround` likho**, constructor `FlagGround(n)` aur ye do methods ke saath. Kisi call me poori rows ya columns nahi padhni. C me constructor `ground_new` hai.
