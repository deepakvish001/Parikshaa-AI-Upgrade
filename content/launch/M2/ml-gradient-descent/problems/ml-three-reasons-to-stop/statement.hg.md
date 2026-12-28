Descent ko khud nahi pata ki kab rukna hai. Hamare trainer ne ek lambi run likh kar rakhi: har step `0, 1, 2, ...` ke liye us waqt ka loss aur sab weights ke slopes. Step `0` shuruaat hai, kisi bhi kadam se pehle. Ab sawaal hai: teen rokne wale rules chalu hon to **run kahan rukti, aur kis rule ki wajah se?**

Step $i$ par rules ye hain:

- `slope`: slope vector ki length `tol_slope` se **kam** hai. Length $\|g\| = \sqrt{g_1^2 + g_2^2 + \dots}$ hai.
- `progress`: loss ke aakhri `patience` badlaav, step $i-1$ se step $i$ wale badlaav ko mila kar, sab **chhote** the. Badlaav chhota tab hai jab loss `tol_gain` se kam gira ya utna hi raha. Jo loss **badha**, wo chhota badlaav nahi hai.
- `limit`: $i$ `cap` ke barabar hai, yaani jitne steps ki zyada se zyada ijaazat hai.

Rules step `0` se har step par dekhe jaate hain. Run us pehle step par rukti hai jahan kam se kam ek rule sach ho. Agar usi step par kai rules sach hon, to upar ki list mein jo pehle aata hai uska naam do.

**`why_stop(loss, slopes, tol_slope, tol_gain, patience, cap)` likho.** `loss` length `m` ka 1-D float array hai, aur `slopes` ka shape `(m, d)` hai, har step ki ek row. Rule ka naam aur step number return karo. Record hamesha step `cap` tak pahunchta hai, isliye jawab hamesha hota hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
