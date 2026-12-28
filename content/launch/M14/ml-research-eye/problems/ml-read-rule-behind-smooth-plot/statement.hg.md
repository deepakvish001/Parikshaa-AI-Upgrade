Ek report mein loss ki smooth curve dikhti hai. Tumhare paas us run ka raw log hai aur curve se padhe hue kuch points, 3 decimals ke saath. Report ye nahi batati ki curve ko smooth kaise kiya gaya. Ye pata karo, phir curve ke wo points batao jo kisi ne nahi padhe.

### Curve

Log mein row $1$ se $n$ tak hain; row $k$ mein loss $y_k$ hai, ya `nan` jab logger fail hua. Row 1 mein hamesha loss hota hai. Curve ek running average $s$ se banti hai jiska **factor** $w$ hai. Log mein neeche jaate hue, loss wali har row ye karti hai

$$s \leftarrow w \cdot s + (1 - w) \cdot y_k$$

`nan` wali row chhod di jaati hai: $s$ waisa hi rehta hai, aur curve wahan apni pichhli value dohrati hai. $c_k$ row $1$ se $k$ tak ke loss ki ginti hai, `nan` rows nahi ginte. Curve in teen mein se ek tareeke se shuru hui:

- **0, zero.** Row 1 se pehle $s = 0$, aur row $k$ par curve $s$ hai.
- **1, corrected.** Row 1 se pehle $s = 0$, aur row $k$ par curve $s / (1 - w^{c_k})$ hai.
- **2, first.** Row 1 se pehle $s = y_1$, aur row $k$ par curve $s$ hai.

Factor in 900 numbers mein se ek hai: `0.100, 0.101, ..., 0.999`.

### Kaunsa rule fit hota hai

Ek rule (ek start aur ek factor) ka **gap** uski curve aur padhe hue points ke beech ka sabse bada absolute farq hai. Rounding ki wajah se sahi rule ka gap zyada se zyada `0.0005` hai. 2700 rules mein se baaki har ek ka gap kam se kam `0.001` hai.

**Do functions likho**, doosra pehle ko use karta hai:

- `start_gaps(y, steps, points)` teen gap aur teen factor return karta hai: har start 0, 1, 2 ke liye saare factors mein sabse chhota gap, aur wo factor jo use deta hai.
- `read_plot(y, steps, points, asked)` teeno sabse chhote gap, sahi start, sahi factor, aur `asked` rows par sahi curve ki bina round ki values return karta hai.

`y` 1-D float array hai jisme `nan` ho sakte hain, `steps` aur `asked` 1 se gine row numbers ke 1-D array hain, `points` 1-D float array hai. Inputs ko mat badalna. Functions ke aas paas ka program cases padhta hai aur result print karta hai.
