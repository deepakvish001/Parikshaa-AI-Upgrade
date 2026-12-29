Railway map par **har na-padhe junction ka type batao**, sirf tracks aur kuch pata types se.

**`junction_kinds(kinds, tracks, k)` likho.** `kinds` mein `n` whole numbers, na padha ja sake to `-1`; `tracks` `(m, 2)` har track ke do sire; junctions 0 se numbered. `0` se `k - 1` tak `n` numbers return karo; sirf na-padhe wale use honge. Inputs ko mat badalna.

Historian ko pata hai:

- Har type ke junctions lagbhag barabar hain. Junction ke **zyadatar tracks ek hi khaas type ki taraf** jaate hain: kuch types ke liye doosra type (yards se workshops), kuch ke liye apna hi.
- Kaun kiske saath jodta hai har map par alag hai aur likha nahi. Agar type `a` ke zyadatar tracks `b` par jaate hain to `b` ke zyadatar `a` par.
- Ek chauthai tak tracks bina kisi plan ke bichhe the.
- Har type ke utne hi thode junctions padhe ja sakte hain; bade maps par zyadatar junctions ka **koi padha jaane wala padosi nahi, ya sirf ek**.
- Har junction ko padosiyon ka sabse common type dena aksar guess se bura tha.

$$\text{score} = \frac{\#\{\text{unreadable junctions with the right kind}\}}{\#\{\text{unreadable junctions}\}}$$

test file ke saare cases par. $\text{score} \ge 0.82$ par pass.
