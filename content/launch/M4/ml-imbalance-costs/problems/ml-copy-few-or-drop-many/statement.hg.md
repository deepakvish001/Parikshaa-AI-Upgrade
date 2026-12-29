Ek-tarfa labels wali table ko do tareekon se barabar karo. `small` sabse kam rows wale label ki rows ki ginti hai, aur `big` sabse zyada wale ki.

**Tareeka 1, drop.** Har row ka ek random number `key` hai. Har label mein sabse chhoti keys wali `small` rows rakho; key barabar ho to chhota index pehle. Jawab saare rakhe hue row indices ki list hai, badhte kram mein.

**Tareeka 2, copy.** Saari rows rehti hain, aur `big` se kam rows wale har label ko `big` hone tak copies milti hain. Labels badhte kram mein lo. Har copy `draw` ka **agla** number kharch karti hai; ye list saare labels ki saanjhi hai. $m$ rows wala label, rows index ke badhte kram mein aur 0 se gini hui, number $d$ ke liye is jagah wali row copy karta hai:

$$\left\lfloor \frac{d \cdot m}{10000} \right\rfloor$$

(neeche round). Copies sirf label ki apni asli rows se banti hain, doosri copies se nahi. Jawab copy hue row indices ki list hai, banne ke kram mein.

**`level_rows(label, key, draw)` likho.** Teeno 1-D whole-number arrays hain; `draw` mein utne hi numbers hain jitni copies chahiye, shayad ek bhi nahi. **Dono jawab return karo**, whole-number arrays ke roop mein. Row indices 0 se shuru hote hain. Inputs mat badalna.
