**Har ek `q` radius `R` ke liye gino ki kitne lamp discs maidan ke inside hain aur kitne partly.**

- `n` lamps hain. Lamp `i` `(x_i, y_i)` par hai aur ek **disc** roshan karta hai: wo saare points jo usse zyada se zyada `r_i` door hain.
- Maidan point `(cx, cy)` ke chaaron taraf radius `R` ka disc hai.
- Lamp disc **inside** hai jab uska har point maidan par ho, kinara bhi shaamil.
- Wo **partly** hai jab inside na ho par maidan ke saath kam se kam ek point common ho. Ek point par chhoona bhi ginta hai.
- Jo lamp disc poore maidan ko dhak le wo partly hai.

Function `lampRings(n, q, cx, cy, x, y, r, radius)` likho (Python aur C me: `lamp_rings`) jo har radius ke liye dono ginti lautaye.
