Surat ki ek kirana chain apni customer table ek college ko dena chahti hai, par ye dikhaye bina ki kis customer ne kitna kharch kiya. Isliye kharch $y_i$ hata diya jaata hai aur uski jagah ek safe dikhne wala number $e_i$ rakha jaata hai: usi area ke **baaki** customers ka average, sab customers ke average ke saath mila kar.

$n_c$ area $c$ ke customers ki ginti hai, $S_c$ unke kharch ka sum, aur $A$ **saare** $n$ customers ka average kharch, row $i$ ko mila kar. Area $c$ ke customer $i$ ke liye

$$e_i = \frac{S_c - y_i + m \cdot A}{n_c - 1 + m}$$

jahan $m \ge 1$ ek poora number hai. College ko areas, numbers $e_i$ aur $m$ milte hain. Use $A$ ya koi sum nahi milta.

Chain ko dikhao ki ye safe nahi hai. **`read_back(area, shown, m)` likho**, jahan `area` 1-D integer array hai aur `shown` $e_i$ ka 1-D float array. Har customer ka kharch ek float array mein return karo, rows ke hi kram mein.

Kharch ko koi bhi real number maano. Koi kharch **pata nahi chal sakta** jab kharch ki do lists, jo is row mein alag hain, bilkul ek hi table dein; wahan `nan` rakho. Baaki har kharch nikalna hai, aur bina zaroorat kahin `nan` nahi hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
