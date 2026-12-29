`n` boxes ko barabar total weight wale `k` groups me baanto.

Box `i` ka weight `w_i` gram hai, aur har box poora ek group me jaata hai. **Ho sake to `YES` aur neeche wali grouping print karo; nahi to `NO`.**

Kaunsi grouping print karni hai:

- Boxes ko bhaari se halke line me lagao; barabar weight input order rakhte hain (box 1, box 3 se pehle).
- Line me chalte hue har box ko `1` se `k` tak group number do.
- Wo acchi grouping print karo jiske group numbers, line ke order me padhne par, **dictionary order me sabse chhote** hon.

Neeche wali search ki pehli milne wali grouping yahi hai, aur sabse bhaari box group `1` me hota hai.

Recursive `place(p, ...)` likho: wo line ke `p`-ve box ko group deta hai aur `p + 1` ke liye khud ko call karta hai. Groups `1, 2, ..., k` try karo aur prune:

- `k` total ko divide na kare to `NO`; warna `target = total / k`.
- `target` se bhaari box ho to `NO`.
- Koi group `target` se aage na jaaye.
- **Symmetry:** ek box ke liye sirf pehla khaali group try karo.

`splitGroups(w, k)` likho (Python aur C me: `split_groups`) jo har box ka group, ya kuch nahi, lautaye. Groups boxes ke **input order** me print karo.
