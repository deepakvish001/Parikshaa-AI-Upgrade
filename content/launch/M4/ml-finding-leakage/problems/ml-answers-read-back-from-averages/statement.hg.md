Har customer ka chhupa hua kharch $y_i$ us number $e_i$ se wapas nikaalo jo uski jagah dikhaya gaya: usi area ke **baaki** customers ka average, saare customers ke average ke saath mila hua.

$n_c$ area $c$ ke customers ki ginti hai, $S_c$ unke kharch ka jod, aur $A$ **saare** $n$ customers ka average kharch, row $i$ samet. Area $c$ ke customer $i$ ke liye

$$e_i = \frac{S_c - y_i + m \cdot A}{n_c - 1 + m}$$

jahan $m \ge 1$ poora number hai. Tumhe areas, numbers $e_i$ aur $m$ milte hain, par $A$ ya koi jod nahi.

**`read_back(area, shown, m)` likho**, jahan `area` 1-D integer array hai aur `shown` $e_i$ ka 1-D float array. Har customer ka kharch, rows ke kram mein, ek **float array mein return karo**.

Kharch ko koi bhi real number maano. Kharch **pata nahi chal sakta** jab kharch ki do aisi lists, jo is row mein alag hain, bilkul wahi table dein; wahan `nan` rakho. Baaki har kharch nikaalna zaroori hai, aur bina zaroorat koi `nan` nahi hona chahiye. Inputs mat badalna.
